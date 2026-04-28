import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Art from "./pages/Art";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import CaseStudies from "./pages/CaseStudies";
import Resume from "./pages/Resume";

const bootLines = [
  "SophiaOS v1.0",
  "--------------------------------",
  "Loading portfolio...",
  "Initializing creative assets...",
  "All systems ready.",
];

// Separate component so useLocation can be called inside BrowserRouter
function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"           element={<Home />} />
        <Route path="/about"      element={<About />} />
        <Route path="/art"        element={<Art />} />
        <Route path="/projects"   element={<Projects />} />
        <Route path="/contact"    element={<Contact />} />
        <Route path="/casestudies" element={<CaseStudies />} />
        <Route path="/resume"     element={<Resume />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const [showBoot, setShowBoot] = useState(true);
  const [bootText, setBootText] = useState("");

  // ── TYPEWRITER BOOT TEXT ──
  useEffect(() => {
    let index = 0;
    let timeoutId;

    function typeLine() {
      if (index >= bootLines.length) return;
      setBootText((prev) => prev + bootLines[index] + "\n");
      index++;
      timeoutId = setTimeout(typeLine, 420);
    }

    typeLine();

    return () => {
      clearTimeout(timeoutId);
      setBootText("");
    };
  }, []);

  // ── STARTUP SOUND ──
  const playStartupSound = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;

    const ctx = new AC();

    const notes = [
      { freq: 196, start: 0.0, dur: 0.12 },
      { freq: 247, start: 0.13, dur: 0.12 },
      { freq: 294, start: 0.26, dur: 0.12 },
      { freq: 370, start: 0.39, dur: 0.12 },
      { freq: 440, start: 0.52, dur: 0.35 },
      { freq: 523, start: 0.6,  dur: 0.55 },
    ];

    notes.forEach(({ freq, start, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "square";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
      gain.gain.setValueAtTime(0.18, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + dur + 0.05);
    });
  };

  // ── HANDLE BOOT CLICK ──
  const handleBootClick = () => {
    playStartupSound();
    setTimeout(() => setShowBoot(false), 600);
  };

  return (
    <div>
      {showBoot && (
        <div id="boot-screen" onClick={handleBootClick}>
          <pre id="boot-text">{bootText}</pre>
        </div>
      )}

      {!showBoot && (
        <BrowserRouter>
          <Navbar />
          <AppRoutes />
          <Footer />
        </BrowserRouter>
      )}
    </div>
  );
}

export default App;
