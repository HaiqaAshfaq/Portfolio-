import { FiCode, FiCpu, FiLayers, FiTarget, FiTrendingUp } from 'react-icons/fi';
import Reveal from '../Reveal';
import AnimatedCounter from '../AnimatedCounter';
import { aboutFeatures, personal } from '../../data/portfolioData';
import './About.css';

const ICONS = [FiCode, FiCpu, FiLayers, FiTarget, FiTrendingUp];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <Reveal className="about__portrait-wrap">
          <div className="about__portrait glass-card">
            <div className="about__portrait-placeholder">
              <span>HA</span>
            </div>
          </div>
          <div className="about__stats">
            <AnimatedCounter value={10} suffix="+" label="Projects Built" />
            <AnimatedCounter value={6} suffix="+" label="Languages & Tools" />
            <AnimatedCounter value={2} suffix="+" label="Years Coding" />
          </div>
        </Reveal>

        <div className="about__copy">
          <Reveal>
            <p className="eyebrow">About Me</p>
            <h2 className="section-heading">Building thoughtful software, one detail at a time</h2>
          </Reveal>

          {personal.bio.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.05}>
              <p className="about__bio">{p}</p>
            </Reveal>
          ))}

          <div className="about__features">
            {aboutFeatures.map((f, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <Reveal key={f.title} delay={0.15 + i * 0.06} className="about__feature glass-card">
                  <span className="about__feature-icon"><Icon /></span>
                  <div>
                    <h3 className="about__feature-title">{f.title}</h3>
                    <p className="about__feature-desc">{f.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
