import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiCompass } from 'react-icons/fi';
import './NotFound.css';

export default function NotFound() {
  return (
    <section className="notfound">
      <motion.div
        className="notfound__glyph"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        404
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
      >
        This page wandered off
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        The page you're looking for doesn't exist or may have moved. Let's get you back on track.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="notfound__actions"
      >
        <Link to="/" className="btn btn-primary"><FiHome /> Back Home</Link>
        <Link to="/#projects" className="btn btn-ghost"><FiCompass /> Explore Projects</Link>
      </motion.div>
    </section>
  );
}
