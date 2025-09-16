import React from 'react';
import { motion } from 'framer-motion';

interface Project {
  title: string;
  description: string;
  link?: string;
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    { title: 'CanSat Project', description: 'Telemetry and water quality analysis.' },
    { title: 'Indoor Navigation System', description: 'Unity-based navigation system.' },
    { title: 'Resume Portfolio', description: 'This portfolio built with React + TS.' }
  ];

  return (
    <motion.section className="projects"
    initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}>
      <h2>Projects</h2>
      {projects.map((proj, index) => (
        <div key={index} className="project-card">
          <h3>{proj.title}</h3>
          <p>{proj.description}</p>
          {proj.link && <a href={proj.link}>View Project</a>}
        </div>
      ))}
    </motion.section>
  );
};

export { Projects };
