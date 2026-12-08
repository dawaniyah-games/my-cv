import { motion } from 'framer-motion';
import PropTypes from 'prop-types';
import styles from './SectionElement.module.css';

const list = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
};

const bullet = {
    hidden: { opacity: 0, x: -12 },
    show: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

const SectionElement = ({ year, title, location, details }) => (
    <motion.section
        className={styles.section}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
    >
        <div className={styles.timeline}>
            <motion.div
                className={styles.tileLineElement}
                variants={{ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 18 } } }}
            >
                {year}
            </motion.div>
            {/* timeline line grows down from the year pill */}
            <motion.div
                className={styles.line}
                style={{ originY: 0 }}
                variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 0.8, ease: 'easeOut', delay: 0.15 } } }}
            />
        </div>
        <motion.div
            className={styles.textContent}
            variants={{ hidden: { opacity: 0, x: 30 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } }}
        >
            <h3>{title}</h3>
            <h4>{location}</h4>
            <motion.ul variants={list}>
                {details.map((detail, index) => (
                    <motion.li key={index} variants={bullet}>{detail}</motion.li>
                ))}
            </motion.ul>
        </motion.div>
    </motion.section>
);

SectionElement.propTypes = {
    year: PropTypes.node,
    title: PropTypes.node,
    location: PropTypes.node,
    details: PropTypes.arrayOf(PropTypes.node).isRequired,
};

export default SectionElement;
