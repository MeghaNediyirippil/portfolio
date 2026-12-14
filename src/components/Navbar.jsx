import { useEffect, useState } from 'react';
import { LuSend, LuMenu, LuX } from 'react-icons/lu';
import { navLinks, profile } from '../data.js';
import Logo from './Logo.jsx';

// Highlights the nav link of the section currently in the middle of the screen.
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el) => el && el.tagName === 'SECTION');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const ids = navLinks.map((l) => l.id);

export default function Navbar() {
  const active = useActiveSection(ids);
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
                  onClick={() => setOpen(false)}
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
