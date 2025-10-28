import styles from "./Header.module.css";
import heroSmall from "../assets/hero1.small.png";
import heroMedium from "../assets/hero1.medium.png";
import heroLarge from "../assets/hero1.large.png";
export default function Header() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.intro}>
        <h1>
          Experience the{" "}
          <span className={styles.highlight}>Taste of Perfection</span>
        </h1>
        <p>
          Discover handcrafted meals made with passion, premium ingredients, and
          a touch of culinary artistry. Every bite is a story of flavor and
          care.
        </p>

        <ul className={styles.btnGroup}>
          <li>
            <a href="#dishes" className={styles.btnPrimary}>
              View Menu
            </a>
          </li>
          <li>
            <a href="#contact" className={styles.btnSecondary}>
              Contact Us
            </a>
          </li>
        </ul>

        <div className={styles.stats}>
          <div>
            <h3>500+</h3>
            <p>Happy Customers</p>
          </div>
          <div>
            <h3>300+</h3>
            <p>Dishes Served</p>
          </div>
          <div>
            <h3>100+</h3>
            <p>5-Star Reviews</p>
          </div>
        </div>
      </div>

      <img
        src={heroSmall}
        srcSet={`${heroSmall} 600w, ${heroMedium} 800w, ${heroLarge} 1200w`}
        sizes="(max-width:600px) 100vw, (max-width:1000px) 80vw, 60vw"
        alt="Delicious steak meal at TastBites"
        loading="lazy"
      />
    </section>
  );
}
