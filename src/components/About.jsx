import styles from "./About.module.css";
import experienceSmall from "../assets/experience.small.jpg";
import experienceMedium from "../assets/experience.medium.jpg";
import experienceLarge from "../assets/experience.large.jpg";
export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.aboutText}>
        <h3>Crafted with Passion, Served with Perfection</h3>
        <p>
          At <span className={styles.highlight}>TastBites</span>, we believe
          every dish tells a story — from handpicked ingredients to the final
          garnish on your plate. Our chefs pour their heart and creativity into
          every meal to bring you a truly unforgettable dining experience.
        </p>
        <p>
          Whether you’re joining us for a casual lunch or a romantic dinner, we
          aim to make each moment special, combining world-class flavor with
          warm, welcoming service.
        </p>

        <div className={styles.aboutExtras}>
          <a href="#dishes" className={styles.btnPrimary}>
            Explore Menu
          </a>
          <div className={styles.stat}>
            <h4>500+</h4>
            <p>Delighted Customers Served</p>
          </div>
        </div>
      </div>

      <div className={styles.aboutImg}>
        <img
          src={experienceSmall}
          srcSet={`${experienceSmall} 600w, ${experienceMedium} 1000w, ${experienceLarge} 1200w`}
          sizes="(max-width:600px) 100vw, (max-width:1000px) 80vw, 60vw"
          alt="Luxury dining experience"
          loading="lazy"
        />
      </div>
    </section>
  );
}
