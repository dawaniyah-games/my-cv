import styles from "./Home.module.css";
import { Link as RouterLink } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import HeroImageSVG from "./HeroImageSVG.jsx";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const Hero = () =>
{
  return (
    <section id="hero" className={styles.hero}>
      <motion.div className={styles.content} variants={container} initial="hidden" animate="show">
        <motion.h1 className={styles.name} variants={item}>
          Mohamed Moghazi
        </motion.h1>
        <motion.h1 className={styles.title} variants={item}>
          Software Engineer – Full Stack
        </motion.h1>
        <motion.p className={styles.description} variants={item}>
          Full-stack software engineer with 14+ years building games, web platforms and multiplayer systems: Unity and C#
          on the client, JavaScript, React and Node.js on the web, plus backend integration. Most recently with EA Ventures
          at Electronic Arts in Vancouver, developing a live 3D football match visualiser in Unity WebGL for the EA SPORTS
          website. Founder of Dawaniyah Games, where I build agentic AI production pipelines.
        </motion.p>
        <motion.div className={styles.LearnmoreBtnContainer} variants={item}>
          <RouterLink to="/resume" className={styles.LearnmoreBtn}>
            Learn more <FaArrowRight className={styles.arrow} aria-hidden="true" />
          </RouterLink>
        </motion.div>
      </motion.div>

      <motion.div
        className={styles.heroImageWrap}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        <HeroImageSVG />
      </motion.div>
    </section>
  );
};

export default Hero;
