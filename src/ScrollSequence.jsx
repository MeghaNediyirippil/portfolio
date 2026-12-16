import { useEffect, useRef } from 'react';

const FRAME_COUNT = 238;

// Desktop frames are 720x1280 with black bars baked in top and bottom; only this
// region is real picture (a 3:4 crop), so that's all we draw. Phones get a
// pre-cropped 540px set (scripts/prepare-frames.mjs): half the download and a
// fraction of the memory, which is what keeps scrubbing reliable on mobile.
const SOURCES = {
  desktop: { dir: 'frames', crop: { x: 0, y: 161, w: 720, h: 958 } },
  mobile: { dir: 'frames-mobile', crop: { x: 0, y: 0, w: 540, h: 719 } },
};

// Load frames coarse-to-fine (every 32nd, then every 16th, ... then the rest) so
// the whole scroll range has a close frame within the first few requests,
// instead of loading 1..238 in order and leaving the end of the page blank.
const loadOrder = (count) => {
  // First and last frames first: the two ends of the page.
  const order = [0, count - 1];
  const seen = new Set(order);
  for (let step = 32; step >= 1; step /= 2) {
    for (let i = 0; i < count; i += step) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
  }
  return order;
};

// How quickly the displayed frame catches up with the scroll position.
// Lower = silkier / more inertia, higher = more direct.
const EASE = 0.1;

// How much of each edge fades into the ambient glow (fraction of the image size).
const FEATHER = 0.16;

// Page background colour the glow is darkened towards (matches --bg in CSS).
const BG = '12, 13, 7';

/**
 * Full-screen canvas fixed behind the page. The frame shown is driven by how
 * far the whole document has been scrolled (top = first frame, bottom = last).
 *
 * Each paint has three layers so the video melts into the page instead of
 * sitting in a box:
 *   1. an ambient glow: the current frame shrunk to a few pixels and stretched
 *      to fill the screen (a free, cheap blur), darkened toward the page colour
 *   2. the frame itself, with its edges feathered out by an alpha mask
 *   3. a soft vignette
 */
export default function ScrollSequence() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const small = window.matchMedia('(max-width: 900px)').matches;
    // Touch devices (phones, tablets) have tight memory: let the browser decode
    // frames on demand instead of forcing all 238 bitmaps to stay decoded.
    const touch = window.matchMedia('(pointer: coarse)').matches;
    const { dir, crop: CROP } = small ? SOURCES.mobile : SOURCES.desktop;
    const framePath = (i) => `/${dir}/frame-${String(i + 1).padStart(3, '0')}.webp`;
    const ctx = canvas.getContext('2d', { alpha: false });
    const images = new Array(FRAME_COUNT);
    let disposed = false;

    // Tiny canvas used to blur the ambient layer by downscaling.
    const tiny = document.createElement('canvas');
    tiny.width = 12;
    tiny.height = 16;
    const tinyCtx = tiny.getContext('2d');

    // Feathered foreground: frame drawn here, then masked, then copied over.
    const fg = document.createElement('canvas');
    const fgCtx = fg.getContext('2d');
    const mask = document.createElement('canvas');
    const layout = { x: 0, y: 0, w: 0, h: 0 };

    let current = 0; // frame being shown (fractional, eased)
    let target = 0; // frame the scroll position asks for
    let drawn = -1; // last frame actually painted
    let rafId = 0;

    const buildMask = (w, h) => {
      mask.width = w;
      mask.height = h;
      const m = mask.getContext('2d');
      const fx = w * FEATHER;
      const fy = h * FEATHER;

      const hGrad = m.createLinearGradient(0, 0, w, 0);
      hGrad.addColorStop(0, 'rgba(0,0,0,0)');
      hGrad.addColorStop(fx / w, 'rgba(0,0,0,1)');
      hGrad.addColorStop(1 - fx / w, 'rgba(0,0,0,1)');
      hGrad.addColorStop(1, 'rgba(0,0,0,0)');
      m.fillStyle = hGrad;
      m.fillRect(0, 0, w, h);

      const vGrad = m.createLinearGradient(0, 0, 0, h);
      vGrad.addColorStop(0, 'rgba(0,0,0,0)');
      vGrad.addColorStop(fy / h, 'rgba(0,0,0,1)');
      vGrad.addColorStop(1 - fy / h, 'rgba(0,0,0,1)');
      vGrad.addColorStop(1, 'rgba(0,0,0,0)');
      m.globalCompositeOperation = 'destination-in';
      m.fillStyle = vGrad;
      m.fillRect(0, 0, w, h);
    };

    // Size the canvas bitmap to its real on-screen size (CSS: 100% x 100lvh).
    // Using the element's size rather than window.innerHeight matters on phones:
    // innerHeight changes every time the address bar shows or hides while
    // scrolling, which used to resize (and clear) the canvas mid-scroll and
    // stretch the picture. 100lvh stays put, so this only reruns on real changes.
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      // Compare with what *this* effect laid out (layout.w is 0 until the first
      // run), not canvas.width: in dev, React StrictMode mounts the effect twice
      // and the canvas is already sized from the first mount.
      if (!w || !h || (layout.w && w === canvas.width && h === canvas.height)) return;
      canvas.width = w;
      canvas.height = h;

      const scale = Math.min(canvas.width / CROP.w, canvas.height / CROP.h); // contain-fit
      layout.w = Math.round(CROP.w * scale);
      layout.h = Math.round(CROP.h * scale);
      layout.x = Math.round((canvas.width - layout.w) / 2);
      layout.y = Math.round((canvas.height - layout.h) / 2);

      fg.width = layout.w;
      fg.height = layout.h;
      buildMask(layout.w, layout.h);
      drawn = -1;
    };

    // Nearest frame that has finished loading, so we never paint a blank.
    const nearestLoaded = (index) => {
      for (let d = 0; d < FRAME_COUNT; d++) {
        if (images[index - d]) return images[index - d];
        if (images[index + d]) return images[index + d];
      }
      return null;
    };

    const draw = (index) => {
      const img = nearestLoaded(index);
      if (!img) return;
      const { width: cw, height: ch } = canvas;

      // 1. Ambient glow.
      tinyCtx.drawImage(img, CROP.x, CROP.y, CROP.w, CROP.h, 0, 0, tiny.width, tiny.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      const cover = Math.max(cw / tiny.width, ch / tiny.height);
      const gw = tiny.width * cover;
      const gh = tiny.height * cover;
      ctx.drawImage(tiny, (cw - gw) / 2, (ch - gh) / 2, gw, gh);
      ctx.fillStyle = `rgba(${BG}, 0.72)`;
      ctx.fillRect(0, 0, cw, ch);

      // 2. Feathered frame.
      fgCtx.globalCompositeOperation = 'source-over';
      fgCtx.drawImage(img, CROP.x, CROP.y, CROP.w, CROP.h, 0, 0, layout.w, layout.h);
      fgCtx.globalCompositeOperation = 'destination-in';
      fgCtx.drawImage(mask, 0, 0);
      ctx.drawImage(fg, layout.x, layout.y);

      // 3. Vignette.
      const v = ctx.createRadialGradient(cw / 2, ch / 2, Math.min(cw, ch) * 0.35, cw / 2, ch / 2, Math.max(cw, ch) * 0.75);
      v.addColorStop(0, `rgba(${BG}, 0)`);
      v.addColorStop(1, `rgba(${BG}, 0.85)`);
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, cw, ch);

      drawn = index;
    };

    // On phones the page scrolls inside #root instead of the window (see the
    // "Mobile: scroll inside #root" block in index.css), so the browser never
    // collapses its address bar, which used to drag the fixed canvas upward on
    // the first swipe. Read whichever one is actually scrolling.
    const root = document.getElementById('root');
    const rootScrolls = () => getComputedStyle(root).overflowY === 'auto';
    let useRoot = rootScrolls();

    const updateTarget = () => {
      const y = useRoot ? root.scrollTop : window.scrollY;
      const max = useRoot
        ? root.scrollHeight - root.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
      target = progress * (FRAME_COUNT - 1);
    };

    const onResize = () => {
      useRoot = rootScrolls();
      updateTarget();
    };

    let last = performance.now();
    const tick = (now) => {
      // Frame-rate independent easing, so 60Hz and 120Hz phones feel the same.
      const dt = Math.min((now - last) / (1000 / 60), 4);
      last = now;
      current += (target - current) * (1 - Math.pow(1 - EASE, dt));
      if (Math.abs(target - current) < 0.01) current = target;
      const index = Math.round(current);
      if (index !== drawn) draw(index);
      rafId = requestAnimationFrame(tick);
    };

    const onFrameReady = (i, img) => {
      if (disposed) return;
      images[i] = img;
      // Repaint if this frame is closer to what should be on screen.
      if (Math.abs(i - Math.round(current)) <= Math.abs(drawn - Math.round(current))) drawn = -1;
    };

    for (const i of loadOrder(FRAME_COUNT)) {
      const img = new Image();
      img.decoding = 'async';
      if (touch) img.onload = () => onFrameReady(i, img);
      img.src = framePath(i);
      if (!touch) img.decode().then(() => onFrameReady(i, img), () => {});
    }

    resize();
    updateTarget();
    current = target;

    // Canvas size changes (rotation, window resize) -> new bitmap size.
    const canvasRo = new ResizeObserver(resize);
    canvasRo.observe(canvas);

    // Page height can change after fonts/content settle — keep progress accurate.
    const ro = new ResizeObserver(updateTarget);
    ro.observe(document.body);
    for (const child of root.children) ro.observe(child);

    window.addEventListener('scroll', updateTarget, { passive: true });
    root.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', onResize);
    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvasRo.disconnect();
      window.removeEventListener('scroll', updateTarget);
      root.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="sequence-canvas" aria-hidden="true" />;
}
