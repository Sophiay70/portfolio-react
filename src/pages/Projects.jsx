import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const sectionVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

function Projects() {
  return (
    <motion.div
      className="screen"
      style={{ justifyContent: "flex-start", alignItems: "center" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="screen-content"
        style={{ paddingTop: "3.5rem", display: "flex", flexDirection: "column", alignItems: "center" }}
        variants={sectionVariants}
        initial="hidden"
        animate="show"
      >
        {/* ── WEBSITES ── */}
        <motion.h2 className="pixel-heading section-title" variants={cardVariants}>
          Websites
        </motion.h2>

        <motion.div className="project-card" variants={cardVariants}>
          <div className="project-image">
            <a className="project-img-link" href="https://fangirlquiz.netlify.app/" target="_blank" rel="noreferrer">
              <img src="/images/concert craze.png" alt="Fangirl Quiz" />
            </a>
          </div>
          <div className="project-info">
            <span className="category-tag">Web Development</span>
            <h2 className="pixel-heading">Fangirl Quiz</h2>
            <p>Interactive quiz website built with HTML, CSS, and JavaScript.</p>
            <a href="https://fangirlquiz.netlify.app/" target="_blank" rel="noreferrer" className="btn btn-dark">
              View Website
            </a>
          </div>
        </motion.div>

        {/* ── GAMES ── */}
        <motion.h2 className="pixel-heading section-title" style={{ marginTop: "2.5rem" }} variants={cardVariants}>
          Games
        </motion.h2>

        <motion.div className="project-card" variants={cardVariants}>
          <div className="project-image">
            <a className="project-img-link" href="https://sophiay70.itch.io/cyoa-yellowjackets" target="_blank" rel="noreferrer">
              <img src="/images/CYOA Yellowjackets.png" alt="CYOA Yellowjackets" />
            </a>
          </div>
          <div className="project-info">
            <span className="category-tag">Game · Narrative</span>
            <h2 className="pixel-heading">CYOA Yellowjackets</h2>
            <p>Interactive choose-your-own-adventure story built in Inky.</p>
            <a href="https://sophiay70.itch.io/cyoa-yellowjackets" target="_blank" rel="noreferrer" className="btn btn-dark">
              Play Game
            </a>
          </div>
        </motion.div>

        {/* ── MOBILE APPS ── */}
        <motion.h2 className="pixel-heading section-title" style={{ marginTop: "2.5rem" }} variants={cardVariants}>
          Mobile Apps
        </motion.h2>

        <motion.div className="project-card" variants={cardVariants}>
          <div className="project-image">
            <img src="/images/tapintohistory.png" alt="Tap Into History" />
          </div>
          <div className="project-info">
            <span className="category-tag">Mobile · AR</span>
            <h2 className="pixel-heading">Tap Into History</h2>
            <p>AR-based educational app prototype designed in Figma.</p>
          </div>
        </motion.div>

        <motion.div className="project-card" variants={cardVariants}>
          <div className="project-image">
            <img src="/images/rewire.png" alt="Rewire" />
          </div>
          <div className="project-info">
            <span className="category-tag">Mobile · Productivity</span>
            <h2 className="pixel-heading">Rewire</h2>
            <p>Habit tracking app prototype focused on goal building and accountability.</p>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default Projects;
