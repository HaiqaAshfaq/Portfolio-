import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiGithub, FiLinkedin, FiSend, FiCheckCircle } from 'react-icons/fi';
import Reveal from '../Reveal';
import { personal } from '../../data/portfolioData';
import './Contact.css';

const CONTACT_ITEMS = [
  { icon: FiPhone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone.replace(/[^0-9+]/g, '')}` },
  { icon: FiMail, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
  { icon: FiGithub, label: 'GitHub', value: 'HaiqaAshfaq', href: personal.github },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'haiqa-ashfaq', href: personal.linkedin },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sent

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    // No backend is wired up — this simulates a submission for demo purposes.
    setStatus('sent');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="section-heading">Let's build something together</h2>
          <p className="section-sub">
            Open to internships, collaborations, and interesting problems. Reach out through any of these channels.
          </p>
        </Reveal>

        <div className="contact__grid">
          <div className="contact__info">
            {CONTACT_ITEMS.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.06} className="contact__info-card glass-card">
                <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                  <span className="contact__info-icon"><item.icon /></span>
                  <div>
                    <p className="contact__info-label">{item.label}</p>
                    <p className="contact__info-value">{item.value}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15} className="contact__form-wrap glass-card">
            {status === 'sent' ? (
              <motion.div
                className="contact__success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <FiCheckCircle />
                <h3>Message sent</h3>
                <p>Thanks for reaching out — I'll get back to you soon.</p>
                <button className="btn btn-ghost btn-sm" onClick={() => setStatus('idle')}>Send another message</button>
              </motion.div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="contact__field">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" />
                </div>
                <div className="contact__field">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
                </div>
                <div className="contact__field">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Tell me about your project or opportunity..." />
                </div>
                <button type="submit" className="btn btn-primary contact__submit">
                  <FiSend /> Send Message
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
