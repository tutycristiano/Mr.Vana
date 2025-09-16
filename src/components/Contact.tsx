import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const Contact: React.FC = () => {
  return (
    <motion.section className="contact"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}>
      <h2>Contact</h2>
        <div className="contact-links">
        <a href="mailto:vana@example.com"><FaEnvelope /> Email</a>
        <a href="https://linkedin.com/in/vana"><FaLinkedin /> LinkedIn</a>
        <a href="https://github.com/tutycristiano"><FaGithub /> GitHub</a>
      </div>
    </motion.section>
  );
};

export { Contact };
