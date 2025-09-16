import { motion } from "framer-motion";

const Header: React.FC = () => {
  return (
    <motion.header
      className="hero"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="hero-title">Vana Bagavath Pandiyan S</h1>
      <p className="hero-subtitle">Final Year Student | ECE | Software Developer</p>
      <a href="/assets/resume.pdf" download className="resume-btn">
        📄 Download Resume
      </a>
    </motion.header>
  );
};

export { Header };
