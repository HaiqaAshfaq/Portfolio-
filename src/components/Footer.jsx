import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personal } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="navbar__mark">HA</span>
          <span>Haiqa Ashfaq</span>
        </div>

        <div className="footer__socials">
          <a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /></a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href={`mailto:${personal.email}`} aria-label="Email"><FiMail /></a>
        </div>

        <p className="footer__credit">Designed &amp; Developed with ❤️ by Haiqa Ashfaq</p>
        <p className="footer__rights">© 2026 All Rights Reserved.</p>
      </div>
    </footer>
  );
}
