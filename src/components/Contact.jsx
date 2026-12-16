import { LuSend, LuMail, LuPhone } from 'react-icons/lu';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { profile } from '../data.js';
import EmailLink from './EmailLink.jsx';

export default function Contact() {
  return (
    <section id="contact" className="section section--tight">
      <div className="container">
        <div className="cta glass reveal">
          <div>
            <p className="cta__lead">Let&apos;s build something</p>
            <h2 className="cta__title">
              Amazing together <span aria-hidden="true">👋</span>
            </h2>
          </div>

          <ul className="contact-list">
            <li>
              <LuMail />
              <EmailLink>{profile.email}</EmailLink>
            </li>
            <li>
              <LuPhone />
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
            </li>
            <li>
              <FaLinkedinIn />
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                {profile.linkedinLabel}
              </a>
            </li>
            <li>
              <FaGithub />
              <a href={profile.github} target="_blank" rel="noreferrer">
                {profile.githubLabel}
              </a>
            </li>
          </ul>

          <EmailLink className="btn btn--outline">
            Get In Touch <LuSend />
          </EmailLink>
        </div>
      </div>
    </section>
  );
}
