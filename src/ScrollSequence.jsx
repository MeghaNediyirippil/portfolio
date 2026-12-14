import { useEffect, useRef } from 'react';

const FRAME_COUNT = 238;
const framePath = (i) => `/frames/frame-${String(i + 1).padStart(3, '0')}.webp`;

// The source frames are 720x1280 with black bars baked in top and bottom.
// Only this region is real picture (a 3:4 crop), so that's all we draw.
const CROP = { x: 0, y: 161, w: 720, h: 958 };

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

    // Size the canvas to the screen's pixel density and lay out the frame.
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);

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

    const updateTarget = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      target = progress * (FRAME_COUNT - 1);
    };

    const tick = () => {
      current += (target - current) * EASE;
      if (Math.abs(target - current) < 0.01) current = target;
      const index = Math.round(current);
      if (index !== drawn) draw(index);
      rafId = requestAnimationFrame(tick);
    };

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = framePath(i);
      img
        .decode()
        .then(() => {
          if (disposed) return;
          images[i] = img;
          // Repaint if this frame is closer to what should be on screen.
          if (Math.abs(i - Math.round(current)) <= Math.abs(drawn - Math.round(current))) drawn = -1;
        })
        .catch(() => {});
    }

    resize();
    updateTarget();
    current = target;

    const onResize = () => {
      resize();
      updateTarget();
    };

    // Page height can change after fonts/content settle — keep progress accurate.
    const ro = new ResizeObserver(updateTarget);
    ro.observe(document.body);

    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', onResize);
    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="sequence-canvas" aria-hidden="true" />;
}
