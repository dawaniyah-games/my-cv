import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useEffect } from "react";
import "../App.css";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Resume from "./Resume";
import Projects from "./Projects";
import Resume_01 from "./Resume_01";
import ProjectPage from "./ProjectPage";

const pageVariants = {
  initial: { opacity: 0, y: 24, filter: "blur(6px)" },
  enter: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -16, filter: "blur(4px)", transition: { duration: 0.25, ease: "easeIn" } },
};

const AppContent = () =>
{
  const location = useLocation();

  // Start every page at the top instead of keeping the old scroll position.
  useEffect(() =>
  {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div>
      <Navbar />

      {/* mode="wait" lets the old page leave before the new one enters,
          so the two pages never stack on top of each other mid-transition. */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={location.pathname}
          variants={pageVariants}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="/Resume_01" element={<Resume_01 />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
    </div>
  );
};

const App = () =>
{
  return (
    <Router basename="/my-cv">
      {/* Honour the visitor's "reduce motion" system setting. */}
      <MotionConfig reducedMotion="user">
        <AppContent />
      </MotionConfig>
    </Router>
  );
};

export default App;
