import React from 'react';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
  const skills = ['React', 'TypeScript', 'Node.js', 'Next.js', 'Python', 'Embedded Systems'];

  return (
    <motion.section className="skills"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}>
      <h2>Skills</h2>
       <div className="skills-grid">
        {skills.map(skill => (
          <span key={skill} className="skill-badge">{skill}</span>
        ))}
      </div>
    </motion.section>
  );
};

export { Skills };
