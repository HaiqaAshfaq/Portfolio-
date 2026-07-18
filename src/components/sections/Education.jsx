import { FiBookOpen } from 'react-icons/fi';
import Reveal from '../Reveal';
import { education, coursework } from '../../data/portfolioData';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section section-alt education">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Education</p>
          <h2 className="section-heading">Academic foundation</h2>
        </Reveal>

        <div className="education__list">
          {education.map((item, i) => (
            <Reveal key={item.degree} delay={i * 0.08} className="education__item glass-card">
              <div>
                <h3 className="education__degree">{item.degree}</h3>
                <p className="education__school">{item.school}</p>
              </div>
              <span className="pill">{item.period}</span>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <h3 className="education__coursework-title">
            <FiBookOpen /> Relevant Coursework
          </h3>
        </Reveal>
        <div className="education__coursework">
          {coursework.map((course, i) => (
            <Reveal key={course} delay={0.05 * i} className="education__course-card glass-card">
              {course}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
