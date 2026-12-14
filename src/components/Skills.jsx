import { LuCpu } from 'react-icons/lu';
import { coreSkills, skillGroups } from '../data.js';
import SectionHead from './SectionHead.jsx';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="panel glass reveal">
          <SectionHead eyebrow="My expertise" icon={LuCpu} title="Skills & Technologies" />

          <ul className="skills">
            {coreSkills.map(({ name, group, note, icon: Icon }) => (
              <li key={name} className="card skill">
                <Icon className="skill__icon" />
                <h3>{name}</h3>
                <div className="skill__meta">
                  <span>{group}</span>
                  <span>{note}</span>
                </div>
                <span className="skill__line" aria-hidden="true" />
              </li>
            ))}
          </ul>

          <div className="skill-groups">
            {skillGroups.map((g) => (
              <div key={g.title} className="skill-group">
                <h3>{g.title}</h3>
                <ul className="chips">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
