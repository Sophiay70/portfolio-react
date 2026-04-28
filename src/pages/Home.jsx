import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const iconVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.35, ease: "easeOut" },
  }),
};

const icons = [
  { screen: "websites", src: "/images/icons/web_icon-removebg-preview.png",        label: "Websites",     route: "/projects" },
  { screen: "games",    src: "/images/icons/game_icon.png",                         label: "Games",        route: "/projects" },
  { screen: "mobile",   src: "/images/icons/mobileapp_icon-removebg-preview.png",   label: "Mobile Apps",  route: "/projects" },
  { screen: "art",      src: "/images/icons/art_icon.png",                          label: "My Artwork",   route: "/art" },
  { screen: "about",    src: "/images/icons/aboutme_icon-removebg-preview.png",     label: "About Me",     route: "/about" },
  { screen: "contact",  src: "/images/icons/contact_icon.png",                      label: "Contact",      route: "/contact" },
  { screen: "casestudies", src: "/images/icons/casestudyicon-removebg-preview.png", label: "Case Studies", route: "/casestudies" },
  { screen: "resume",   src: "/images/icons/resume_icon-removebg-preview.png",      label: "Resume",       route: "/resume" },
];

function Home() {
  const navigate = useNavigate();

  return (
    <motion.div
      id="screen-home"
      className="screen active"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="hero-inner">
        <motion.h1
          className="hero-title"
          data-text="SOPHIA YGARZA"
          style={{ position: "relative" }}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          SOPHIA YGARZA
        </motion.h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          UI/UX Designer &amp; Developer
        </motion.p>

        <div className="quick-nav">
          {icons.map(({ screen, src, label, route }, i) => (
            <motion.button
              key={screen}
              className="qn-btn"
              data-screen={screen}
              onClick={() => navigate(route)}
              custom={i}
              variants={iconVariants}
              initial="hidden"
              animate="show"
            >
              <img className="qn-icon" src={src} alt={label} />
              <span className="qn-label">{label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default Home;
