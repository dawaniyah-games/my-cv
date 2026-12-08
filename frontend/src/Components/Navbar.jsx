import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import styles from "./Navbar.module.css";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () =>
{
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () =>
  {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className={styles.navbarContainer}>
      <nav className={styles.navbar}>
        <ul
          className={`${styles.navButtons} ${isMobileMenuOpen ? styles.mobileMenuActive : styles.mobileMenuInactive}`}
        >
          <li>
            <NavLink end to="/" onClick={isMobileMenuOpen ? toggleMobileMenu : undefined}
              className={({ isActive }) => (isActive ? styles.active : undefined)}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink end to="/about" onClick={isMobileMenuOpen ? toggleMobileMenu : undefined}
              className={({ isActive }) => (isActive ? styles.active : undefined)}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink end to="/resume" onClick={isMobileMenuOpen ? toggleMobileMenu : undefined}
              className={({ isActive }) => (isActive ? styles.active : undefined)}>
              Resume
            </NavLink>
          </li>
          <li>
            <NavLink to="/projects" onClick={isMobileMenuOpen ? toggleMobileMenu : undefined}
              className={({ isActive }) => (isActive ? styles.active : undefined)}>
              Projects
            </NavLink>
          </li>
        </ul>
        <motion.button
          type="button"
          className={styles.menuIcon}
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          whileTap={{ scale: 0.85, rotate: 90 }}
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </motion.button>
      </nav>
    </div>
  );
};

export default Navbar;