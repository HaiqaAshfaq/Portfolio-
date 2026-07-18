import Reveal from '../Reveal';
import { experience } from '../../data/portfolioData';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section section-alt experience">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Experience</p>
          <h2 className="section-heading">Where I've been putting the craft to work</h2>
        </Reveal>

        <div className="experience__timeline">
          <div className="experience__thread" aria-hidden="true" />
          {experience.map((item, i) => (
            <Reveal key={item.role} delay={0.1 * i} className="experience__item">
              <span className="experience__dot" aria-hidden="true" />
              <div className="experience__card glass-card">
                <div className="experience__card-top">
                  <h3 className="experience__role">{item.role}</h3>
                  <span className="pill">{item.period}</span>
                </div>
                <p className="experience__company">{item.company}</p>
                <p className="experience__desc">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
