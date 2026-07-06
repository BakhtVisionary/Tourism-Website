import { useState } from "react";
import styles from "./Navbar.module.css";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Expeditions", href: "#tours" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

// Navbar receives no tour data — it only needs the section links.
// Demonstrates a leaf-level component with purely local UI state (menu open/closed).
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.navbar}>
      <div className={`container ${styles.inner}`}>
        <a href="#home" className={styles.logo} onClick={closeMenu}>
          <span className={styles.logoMark}>△</span>
          <span className={styles.logoText}>
            Sarhad <em>Expeditions</em>
          </span>
        </a>

        <nav className={`${styles.links} ${menuOpen ? styles.linksOpen : ""}`}>
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a href="#tours" className={styles.cta} onClick={closeMenu}>
            Find a trip
          </a>
        </nav>

        <button
          className={styles.hamburger}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
