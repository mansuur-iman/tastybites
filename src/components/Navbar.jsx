import styles from "./Navbar.module.css";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className={styles.nav}>
      <h1 className={styles.logo}>TastBites</h1>
      <ul className={`${styles.navLinks} ${open ? styles.showMenu : ""}`}>
        <li>
          <a href="#hero">Home</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#dishes">Popular</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

      {open ? (
        <X className={styles.menuIcon} onClick={() => setOpen(false)} />
      ) : (
        <Menu className={styles.menuIcon} onClick={() => setOpen(true)} />
      )}
    </nav>
  );
}
