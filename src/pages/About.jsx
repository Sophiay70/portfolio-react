import { motion } from "framer-motion";

const skills = [
  "HTML", "CSS", "JavaScript", "React",
  "Figma", "UX/UI Design", "Canva", "PHP",
  "MySQL", "Adobe Creative Suite",
  "Responsive Web Design", "Wireframing",
  "Prototyping", "SEO",
];

const languages = ["English", "Spanish"];

const tagVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
};

function About() {
  return (
    <motion.div
      id="screen-about"
      className="screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="screen-content">
        <motion.h2
          className="about-heading"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          About Me
        </motion.h2>

        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5, ease: "easeOut" }}
        >
          <div className="about-image-wrap">
            <img src="/images/about me.jpg" alt="Sophia" />
            <span className="about-name">Sophia Ygarza</span>
            <span className="about-caption">Digital Media @ UCF</span>
          </div>

          <div>
            <p>
              Hi, I'm Sophia, a Digital Media major at the University of Central Florida
              with a passion for designing meaningful digital experiences. I specialize in
              UI/UX and web design, focusing on creating intuitive, user-centered interfaces
              that are both functional and visually engaging. My background in customer service
              and creative projects has shaped me into a strong communicator and problem-solver
              who prioritizes the user experience. I'm always looking for opportunities to grow
              as a designer and create work that truly resonates with people.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="skills-section"
          style={{ marginTop: "1.5rem" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <h3 className="skills-heading">Skills</h3>
          <motion.div
            className="skills-list"
            variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            initial="hidden"
            animate="show"
          >
            {skills.map((skill) => (
              <motion.span key={skill} className="skill-tag" variants={tagVariants}>
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="skills-section"
          style={{ marginTop: "1rem" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.4 }}
        >
          <h3 className="skills-heading">Languages</h3>
          <div className="skills-list">
            {languages.map((lang) => (
              <span key={lang} className="skill-tag">{lang}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default About;
