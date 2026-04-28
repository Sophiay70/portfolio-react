import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const cards = [
  { src: "/images/artwork/Color Theory.jpg",    title: "Color Theory", medium: "Digital Art", tilt: "art-tilt-left" },
  { src: "/images/artwork/SelfPortrait.jpg",    title: "Self Portrait", medium: "Digital Art", tilt: "art-tilt-right" },
  { src: "/images/artwork/parrot.jpg",          title: "Parrot",       medium: "Digital Art", tilt: "art-tilt-none" },
];

const valueSeries = [
  { src: "/images/artwork/value1.jpg", label: "Value Study 1" },
  { src: "/images/artwork/value2.jpg", label: "Value Study 2" },
  { src: "/images/artwork/value3.jpg", label: "Value Study 3" },
];

const allImages = [
  ...cards.map((c) => ({ src: c.src, desc: c.title })),
  ...valueSeries.map((v) => ({ src: v.src, desc: v.label })),
];

const galleryVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  show:   { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

function Art() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const open  = (i) => setLightboxIndex(i);
  const close = () => setLightboxIndex(null);
  const prev  = () => setLightboxIndex((i) => (i - 1 + allImages.length) % allImages.length);
  const next  = () => setLightboxIndex((i) => (i + 1) % allImages.length);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape")     close();
      if (e.key === "ArrowLeft")  prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex]);

  return (
    <motion.div
      id="screen-art"
      className="screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="screen-content">
        <motion.div
          className="art-thought-bubble"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          my artwork ✦
        </motion.div>

        <motion.div
          className="art-gallery"
          variants={galleryVariants}
          initial="hidden"
          animate="show"
        >
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              className={`art-card ${card.tilt}`}
              variants={cardVariants}
            >
              <img src={card.src} alt={card.title} onClick={() => open(i)} />
              <div className="art-info">
                <div className="art-info-row">
                  <span className="art-info-label">title</span>
                  {card.title}
                </div>
                <div className="art-info-row">
                  <span className="art-info-label">medium</span>
                  {card.medium}
                </div>
              </div>
            </motion.div>
          ))}

          <motion.div
            className="art-card art-card-series art-tilt-none"
            variants={cardVariants}
          >
            <div className="art-series-images">
              {valueSeries.map((img, i) => (
                <img key={img.label} src={img.src} alt={img.label} onClick={() => open(cards.length + i)} />
              ))}
            </div>
            <div className="art-info">
              <div className="art-info-row">
                <span className="art-info-label">series</span>
                Value Study Series
              </div>
              <div className="art-info-row">
                <span className="art-info-label">medium</span>
                Digital Art
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {lightboxIndex !== null && (
        <div id="art-lightbox" className="open" onClick={close}>
          <button className="lightbox-arrow" onClick={(e) => { e.stopPropagation(); prev(); }}>‹</button>
          <div id="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <img id="lightbox-img" src={allImages[lightboxIndex].src} alt={allImages[lightboxIndex].desc} />
            <p id="lightbox-desc">{allImages[lightboxIndex].desc}</p>
          </div>
          <button className="lightbox-arrow" onClick={(e) => { e.stopPropagation(); next(); }}>›</button>
          <button id="lightbox-close" onClick={close}>✕</button>
        </div>
      )}
    </motion.div>
  );
}

export default Art;
