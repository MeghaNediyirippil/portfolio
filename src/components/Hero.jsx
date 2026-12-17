import { LuMapPin, LuArrowUpRight, LuDownload, LuMouse } from 'react-icons/lu';
import { profile, stats, socials } from '../data.js';
import EmailLink from './EmailLink.jsx';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__grid">
        <div className="hero__intro reveal">
          <span className="pill">
            <LuMapPin /> {profile.location}
          </span>

          <h1 className="hero__title">
            <span className="hero__hi">Hi, I&apos;m</span>
            <span className="hero__name">
              {profile.name}
              <span className="caret" aria-hidden="true" />
            </span>
          </h1>

          <p className="hero__role">{profile.role}</p>
          <p className="hero__text">{profile.tagline}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View My Work <LuArrowUpRight />
            </a>
            {/* Opens in a new tab as well as downloading: in-app browsers (LinkedIn,
                Instagram, WhatsApp) ignore download links but can show the PDF. */}
            <a
              href="/Megha_NJ_Resume.pdf"
              className="btn btn--ghost"
              download="Megha_NJ_Resume.pdf"
              target="_blank"
              rel="noopener"
            >
              Download CV <LuDownload />
            </a>
          </div>
        </div>

        <aside className="hero__aside reveal" aria-label="Highlights">
          <ul className="stats glass">
            {stats.map(({ value, label, icon: Icon }) => (
              <li key={label}>
                <span className="stats__icon">
                  <Icon />
                </span>
                <span>
                  <b>{value}</b>
                  {label}
                </span>
              </li>
            ))}
          </ul>

          <ul className="socials">
            {socials.map(({ label, href, icon: Icon, external, email }) => (
              <li key={label}>
                {email ? (
                  <EmailLink aria-label={`Email ${profile.email}`} title={profile.email} className="glass">
                    <Icon />
                  </EmailLink>
                ) : (
                <a
                  href={href}
                  aria-label={label}
                  title={label}
                  className="glass"
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <Icon />
                </a>
                )}
              </li>
            ))}
          </ul>
        </aside>

        <a href="#about" className="scroll-hint">
          <LuMouse /> Scroll down
        </a>
      </div>
    </section>
  );
}
