import styles from "./Why.module.css";
import { Star, Leaf, Clock, Utensils } from "lucide-react";

export default function Why() {
  return (
    <section id="why" className={styles.why}>
      <h2>Why Choose Us</h2>
      <div className={styles.cards}>
        <div className={styles.card}>
          <Star size={48} strokeWidth={1.5} color="#e7b10a" />
          <h4>Top Quality</h4>
          <p>
            We serve only premium-grade ingredients ensuring every dish meets
            the highest standards.
          </p>
        </div>
        <div className={styles.card}>
          <Leaf size={48} strokeWidth={1.5} color="#e7b10a" />
          <h4>Fresh Ingredients</h4>
          <p>
            Our ingredients are sourced daily from trusted farms and local
            markets.
          </p>
        </div>
        <div className={styles.card}>
          <Clock size={48} strokeWidth={1.5} color="#e7b10a" />
          <h4>Quick Service</h4>
          <p>
            Delicious food doesn’t have to wait. We deliver quality and speed in
            every order.
          </p>
        </div>
        <div className={styles.card}>
          <Utensils size={48} strokeWidth={1.5} color="#e7b10a" />
          <h4>Master Chefs</h4>
          <p>
            Our talented chefs craft each plate with creativity and a passion
            for excellence.
          </p>
        </div>
      </div>
    </section>
  );
}
