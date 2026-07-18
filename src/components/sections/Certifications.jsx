import { FiAward } from 'react-icons/fi';
import Reveal from '../Reveal';
import { certifications } from '../../data/portfolioData';
import './Certifications.css';

export default function Certifications() {
  return (
    <section id="certifications" className="section certifications">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Certifications</p>
          <h2 className="section-heading">Credentials that back the work</h2>
        </Reveal>

        <div className="certifications__grid">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 0.08} className="certifications__card glass-card">
              <span className="certifications__icon"><FiAward /></span>
              <div>
                <h3 className="certifications__name">{cert.name}</h3>
                <p className="certifications__meta">{cert.platform} &middot; Issued {cert.issued}</p>
                <p className="certifications__id">Credential ID: {cert.credentialId}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
