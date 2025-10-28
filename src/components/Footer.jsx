import styles from "./Footer.module.css";
import {
  Instagram,
  Twitter,
  Facebook,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.col}>
          <h5>TastBites</h5>
          <p>
            At TastBites, we blend passion and perfection to create
            unforgettable culinary experiences.
          </p>
          <ul className={styles.social}>
            <li className={styles.icon}>
              <Facebook />
            </li>
            <li className={styles.icon}>
              <Twitter />
            </li>
            <li className={styles.icon}>
              <Instagram />
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <h5>Quick Links</h5>
          <ul>
            <li>
              <a href="#hero">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#dishes">Dishes</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <h5>Contact</h5>
          <ul className={styles.contactList}>
            <li>
              <MapPin size={18} /> 123 Flavor Street, Nairobi
            </li>
            <li>
              <Phone size={18} /> +254 712 345 678
            </li>
            <li>
              <Mail size={18} /> hello@tastbites.com
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>&copy; {new Date().getFullYear()} TastBites. All rights reserved.</p>
      </div>
    </footer>
  );
}
