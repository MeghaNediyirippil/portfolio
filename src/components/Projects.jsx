import { LuLayers } from 'react-icons/lu';
import { projects } from '../data.js';
import SectionHead from './SectionHead.jsx';
import Thumb from './Thumb.jsx';
import Point, { pointKey } from './Point.jsx';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="panel glass reveal">
          <SectionHead
            eyebrow="Featured work"
            icon={LuLayers}
            title="Products I Build For"
            aside={<span className="section-note">Software Engineer (Frontend) · Cloudstack Automation</span>}
          />

          <ul className="projects">
            {projects.map((p) => (
              <li key={p.title} className="card project">
                <Thumb variant={p.thumb} />
                <h3>{p.title}</h3>
                <p className="project__kind">{p.kind}</p>
                {p.metric && <p className="project__metric">{p.metric}</p>}
                <p className="project__overview">{p.overview}</p>
                <ul className="project__points">
                  {p.points.map((pt) => (
                    <Point key={pointKey(pt)} value={pt} />
                  ))}
                </ul>
                <ul className="tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
