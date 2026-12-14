import { LuArrowUp } from 'react-icons/lu';
import { navLinks, profile } from '../data.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <ul className="footer__links">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`}>{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="#home" className="to-top">
          <span>
            <LuArrowUp />
          </span>
          Back to Top
        </a>
      </div>
    </footer>
  );
}
