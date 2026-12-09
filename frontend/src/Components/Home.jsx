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
          Senior Game Engineer
        </motion.h1>
        <motion.p className={styles.description} variants={item}>
          Senior Game Engineer with 14+ years of experience in game development, web, AR/VR, and interactive software.
          Specialized in Unity, C#, gameplay systems, and multiplayer experiences. Currently a Software Engineer at
          EA SPORTS in Vancouver, and founder of Dawaniyah Games. Shipped work at Chimera Entertainment and Freeletics.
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
