import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiActivity, FiTarget, FiCode, FiImage, FiCheckSquare,
  FiAlertTriangle, FiTool, FiBookOpen, FiUser, FiGithub, FiExternalLink, FiArrowLeft,
} from 'react-icons/fi';
import Reveal from '../components/Reveal';
import { healthCheck } from '../data/portfolioData';
import './HealthCheck.css';

function ListCard({ icon: Icon, title, items }) {
  return (
    <Reveal className="hc__list-card glass-card">
      <div className="hc__list-head">
        <span className="hc__list-icon"><Icon /></span>
        <h3>{title}</h3>
      </div>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </Reveal>
  );
}

export default function HealthCheck() {
  return (
    <div className="hc">
      <section className="hc__hero">
        <div className="hc__hero-bg" aria-hidden="true">
          <motion.span
            className="hc__orb"
            animate={{ x: [0, 30, -20, 0], y: [0, -20, 15, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        <div className="container hc__hero-content">
          <Link to="/#projects" className="hc__back">
            <FiArrowLeft /> Back to Projects
          </Link>
          <motion.span
            className="hc__hero-icon"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <FiActivity />
          </motion.span>
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            Internship Project &middot; Fly Rank AI
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span className="gold-text">{healthCheck.title}</span>
          </motion.h1>
          <motion.p
            className="hc__tagline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            {healthCheck.tagline}
          </motion.p>
          <motion.div
            className="hc__hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            {healthCheck.github ? (
              <a href={healthCheck.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <FiGithub /> GitHub Repository
              </a>
            ) : (
              <span className="pill">Internal project — repository private</span>
            )}
            {healthCheck.demo && (
              <a href={healthCheck.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <FiExternalLink /> Live Demo
              </a>
            )}
          </motion.div>
        </div>
      </section>

      <section className="section hc__overview">
        <div className="container hc__overview-grid">
          <Reveal>
            <p className="eyebrow">Overview</p>
            <h2 className="section-heading">What Health Check does</h2>
            <p className="section-sub" style={{ maxWidth: '100%' }}>{healthCheck.overview}</p>
          </Reveal>
          <Reveal delay={0.1} className="hc__objective glass-card">
            <span className="hc__list-icon"><FiTarget /></span>
            <div>
              <h3>Objective</h3>
              <p>{healthCheck.objective}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt hc__tech">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Technologies Used</p>
            <h2 className="section-heading">Built with</h2>
          </Reveal>
          <div className="hc__tech-tags">
            {healthCheck.technologies.map((t, i) => (
              <motion.span
                key={t}
                className="pill hc__tech-tag"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <FiCode /> {t}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      <section className="section hc__screens">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Interface Preview</p>
            <h2 className="section-heading">A glance at the dashboard</h2>
          </Reveal>
          <div className="hc__screens-grid">
            {['Dashboard Overview', 'Service Detail', 'Mobile View'].map((label, i) => (
              <Reveal key={label} delay={i * 0.08} className="hc__screen-card glass-card">
                <div className="hc__screen-placeholder">
                  <FiImage />
                  <span>{label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt hc__details">
        <div className="container hc__details-grid">
          <ListCard icon={FiCheckSquare} title="Features Implemented" items={healthCheck.features} />
          <ListCard icon={FiAlertTriangle} title="Challenges Faced" items={healthCheck.challenges} />
          <ListCard icon={FiTool} title="Solutions Applied" items={healthCheck.solutions} />
          <ListCard icon={FiBookOpen} title="Key Learnings" items={healthCheck.learnings} />
        </div>
      </section>

      <section className="section hc__contributions">
        <div className="container">
          <Reveal className="hc__contrib-card glass-card">
            <span className="hc__list-icon"><FiUser /></span>
            <div>
              <h3>My Contributions</h3>
              <ul>
                {healthCheck.contributions.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
