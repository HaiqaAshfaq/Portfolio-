import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiActivity } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Reveal from '../Reveal';
import { projects } from '../../data/portfolioData';
import './Projects.css';

export default function Projects() {
  return (
    <section id="projects" className="section section-alt projects">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Projects</p>
          <h2 className="section-heading">Selected work</h2>
          <p className="section-sub">
            A mix of AI systems, algorithmic problem-solving, and full front-end applications — from search agents to production-ready web apps.
          </p>
        </Reveal>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <Reveal
              key={project.id}
              delay={0.06 * (i % 4)}
              className={`projects__card glass-card ${project.featured ? 'projects__card--featured' : ''}`}
            >
              {project.featured && <span className="projects__badge">⭐ Featured</span>}
              <div className="projects__image">
                <span className="projects__image-initials">
                  {project.name.split(' ').slice(0, 2).map((w) => w[0]).join('')}
                </span>
              </div>

              <div className="projects__body">
                <h3 className="projects__name">{project.name}</h3>
                <p className="projects__desc">{project.description}</p>

                <div className="projects__tech">
                  {project.tech.map((t) => (
                    <span key={t} className="pill">{t}</span>
                  ))}
                </div>

                <div className="projects__actions">
                  <motion.a
                    whileHover={{ y: -2 }}
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm"
                  >
                    <FiGithub /> GitHub
                  </motion.a>
                  {project.demo && (
                    <motion.a
                      whileHover={{ y: -2 }}
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <FiExternalLink /> Live Demo
                    </motion.a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.3} className="projects__card projects__card--health glass-card">
            <span className="projects__badge projects__badge--internship">Internship Project</span>
            <div className="projects__image projects__image--health">
              <FiActivity />
            </div>
            <div className="projects__body">
              <h3 className="projects__name">Health Check</h3>
              <p className="projects__desc">
                A real-time service health monitoring dashboard built during my internship at Fly Rank AI. See the full case study.
              </p>
              <div className="projects__actions">
                <Link to="/health-check" className="btn btn-primary btn-sm">
                  View Case Study
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
