import { useEffect, useState } from 'react';
import { LuSend, LuMenu, LuX } from 'react-icons/lu';
import { navLinks, profile } from '../data.js';
import Logo from './Logo.jsx';

// Highlights the nav link of the section being read: the last section whose top
// has passed 40% of the screen height. At the very bottom of the page the last
// section (Contact) wins, because it is too short to ever reach that line.
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el) => el && el.tagName === 'SECTION');
    const root = document.getElementById('root');
    let frame = 0;

    const update = () => {
      frame = 0;
      // On phones the page scrolls inside #root (see index.css), elsewhere the window does.
      const scroller = getComputedStyle(root).overflowY === 'auto' ? root : document.documentElement;
      const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4;
      if (atBottom && els.length) {
        setActive(els[els.length - 1].id);
        return;
      }
      const line = window.innerHeight * 0.4;
      let current = els[0]?.id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      if (current) setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    // Capture phase catches scrolling of #root as well as the window.
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);
  return [active, setActive];
}

const ids = navLinks.map((l) => l.id);

export default function Navbar() {
  const [active, setActive] = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-wrap">
      <div className="container nav-row">
        <nav className="nav glass">
          <a href="#home" className="logo" aria-label={`${profile.name} home`}>
            <Logo />
            <span>
              {profile.firstName} <b>{profile.name.slice(profile.firstName.length + 1)}</b>
            </span>
          </a>

          <ul className={`nav__links ${open ? 'is-open' : ''}`}>
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={active === l.id ? 'is-active' : ''}
                  onClick={() => {
                    setActive(l.id);
                    setOpen(false);
                  }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            className="nav__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <LuX /> : <LuMenu />}
          </button>
        </nav>

        <a href="#contact" className="btn btn--outline nav__cta">
          Let&apos;s Talk <LuSend />
        </a>
      </div>
    </header>
  );
}
