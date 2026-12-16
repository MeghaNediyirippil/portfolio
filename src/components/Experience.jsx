import { LuBriefcaseBusiness, LuCalendar } from 'react-icons/lu';
import { experience } from '../data.js';
import SectionHead from './SectionHead.jsx';
import Point, { pointKey } from './Point.jsx';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="panel glass reveal">
          <SectionHead eyebrow="Career" icon={LuBriefcaseBusiness} title="Professional Experience" />

          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.role} className="timeline__item">
                <span className={`timeline__dot ${job.current ? 'is-current' : ''}`} aria-hidden="true" />
                <div className="card job">
                  <div className="job__head">
                    <div>
                      <h3>{job.role}</h3>
                      <p className="job__company">{job.company}</p>
                    </div>
                    <span className="job__duration">
                      <LuCalendar /> {job.duration}
                    </span>
                  </div>

                  <ul className="job__points">
                    {job.points.map((p) => (
                      <Point key={pointKey(p)} value={p} />
                    ))}
                  </ul>

                  <ul className="tags">
                    {job.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
