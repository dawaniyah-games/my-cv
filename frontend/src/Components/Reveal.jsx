import { motion } from "framer-motion";
import PropTypes from "prop-types";

// Fades and slides its children in the first time they scroll into view.
const Reveal = ({ children, delay = 0, y = 30, x = 0, className, as = "div" }) =>
{
    const Tag = motion[as] || motion.div;
    return (
        <Tag
            className={className}
            initial={{ opacity: 0, y, x }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </Tag>
    );
};

Reveal.propTypes = {
    children: PropTypes.node,
    delay: PropTypes.number,
    y: PropTypes.number,
    x: PropTypes.number,
    className: PropTypes.string,
    as: PropTypes.string,
};

export default Reveal;
