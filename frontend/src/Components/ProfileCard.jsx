import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaGamepad } from "react-icons/fa";
import styles from "./ProfileCard.module.css";
import profile_img from "../assets/profile_img.png";
import TypingAnimation from "./TypingAnimation";

const ProfileCard = () =>
{
    return (
        <div className={styles.container} >
            <div className={styles.background} >
                < div className={styles.profileCard} >
                    <motion.img
                        src={profile_img}
                        alt="Mohamed Moghazi"
                        className={styles.profileImage}
                        initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 120, damping: 14 }}
                        whileHover={{ scale: 1.04 }}
                    />

                    <div className={styles.profileDetails}>
                        <h2 className={styles.greeting}>Hi!</h2>
                        <h1 className={styles.name}>I'm Mohamed Moghazi</h1>
                        <div className={styles.details}>
                            <p><span className={styles.label}>RESIDENCE:</span> CANADA</p>
                            <p><span className={styles.label}>CITY:</span> VANCOUVER</p>
                            <p>
                                <span className={styles.label}>EMAIL:</span>{" "}
                                <a href="mailto:Eng.moghazy@gmail.com" className={styles.link}>Eng.moghazy@gmail.com</a>
                            </p>
                            <p><span className={styles.label}>PHONE:</span> +49 (0) 15229018095</p>
                        </div>
                        <div className={styles.socialLinks}>
                            <a href="https://www.linkedin.com/in/mohamed-moghazi-9a729554/" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                                <FaLinkedin className={styles.icon} /> LinkedIn
                            </a>
                            <a href="https://github.com/dawaniyah-games" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                                <FaGithub className={styles.icon} /> GitHub
                            </a>
                            <a href="https://www.dawaniyahgames.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                                <FaGamepad className={styles.icon} /> Dawaniyah Games
                            </a>
                        </div>
                        <p className={styles.codeTag}>
                            <TypingAnimation />
                        </p>
                    </div>
                </div>
            </ div>
        </div>
    );
};

export default ProfileCard;
