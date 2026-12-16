import { FaGithub } from 'react-icons/fa';
import { LuUser, LuGraduationCap, LuAward, LuBadgeCheck, LuMapPin, LuBriefcase, LuMail } from 'react-icons/lu';
import { profile, education, awards, certifications } from '../data.js';
import SectionHead from './SectionHead.jsx';
import EmailLink from './EmailLink.jsx';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="panel glass reveal">
          <SectionHead eyebrow="About me" icon={LuUser} title="Frontend engineer who owns the whole feature" />

          <div className="about">
            <div className="about__story">
              {profile.summary.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}

              <ul className="facts">
                <li>
                  <LuBriefcase /> Frontend Developer at Cloudstack Automation
                </li>
                <li>
                  <LuMapPin /> {profile.location}
                </li>
                <li>
                  <LuMail /> <EmailLink>{profile.email}</EmailLink>
                </li>
                <li>
                  <FaGithub />{' '}
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    {profile.githubLabel}
                  </a>
                </li>
              </ul>
            </div>

            <div className="about__side">
              <h3 className="mini-title">
                <LuGraduationCap /> Education
              </h3>
              <ul className="edu">
                {education.map((e) => (
                  <li key={e.degree} className="card edu__item">
                    <span className="edu__years">{e.years}</span>
                    <b>{e.degree}</b>
                    <span>{e.school}</span>
                    <span className="edu__uni">{e.university}</span>
                  </li>
                ))}
              </ul>

              <div className="about__lists">
                <div>
                  <h3 className="mini-title">
                    <LuAward /> Awards
                  </h3>
                  <ul className="awards">
                    {awards.map((a) => (
                      <li key={a.title} className="card award">
                        <b>{a.title}</b>
                        <span className="award__org">{a.org}</span>
                        <span>{a.note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mini-title">
                    <LuBadgeCheck /> Certifications
                  </h3>
                  <ul className="awards">
                    {certifications.map((c) => (
                      <li key={c.title} className="card award">
                        <b>{c.title}</b>
                        <span className="award__org">
                          {c.issuer} · {c.date}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
