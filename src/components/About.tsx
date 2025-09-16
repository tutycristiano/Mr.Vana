import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <motion.section className="about"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}>
      <h2>About Me</h2>
      <p>
        Passionate developer with experience in React, TypeScript, and embedded systems. I love building interactive web applications and solving real-world problems.
      </p>
    </motion.section>
  );
};

export { About };
