import { motion } from 'framer-motion';
import {
  FiCode, FiLayers, FiTool, FiCpu,
} from 'react-icons/fi';
import Reveal from '../Reveal';
import { skills } from '../../data/portfolioData';
import './Skills.css';

const CATEGORY_ICON = {
  Languages: FiCode,
  Frontend: FiLayers,
  Tools: FiTool,
  Domains: FiCpu,
};

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Technical Skills</p>
          <h2 className="section-heading">The tools I reach for</h2>
        </Reveal>

        <div className="skills__grid">
          {Object.entries(skills).map(([category, items], catIdx) => {
            const Icon = CATEGORY_ICON[category] ?? FiCode;
            return (
              <Reveal key={category} delay={catIdx * 0.08} className="skills__category glass-card">
                <div className="skills__category-head">
                  <span className="skills__category-icon"><Icon /></span>
                  <h3>{category}</h3>
                </div>
                <div className="skills__tags">
                  {items.map((item, i) => (
                    <motion.span
                      key={item}
                      className="skills__tag"
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.04 }}
                      whileHover={{ y: -3, borderColor: 'var(--gold)' }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
