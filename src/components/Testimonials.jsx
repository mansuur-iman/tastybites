import styles from "./Testimonials.module.css";
import michaelAvatar from "../assets/michel.jpg";
import sarahAvatar from "../assets/sarah.jpg";
import emilyAvatar from "../assets/emily.jpg";

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.testimonials}>
      <h2>What Our Customers Say</h2>
      <div className={styles.testimonialGrid}>
        {[
          {
            img: sarahAvatar,
            name: "Sarah Johnson",
            text: "The steak was perfectly cooked and the service was amazing!",
          },
          {
            img: michaelAvatar,
            name: "Michael Brown",
            text: "I loved the creamy pasta — fresh, flavorful, and perfect!",
          },
          {
            img: emilyAvatar,
            name: "Emily Davis",
            text: "A hidden gem! The food, the service, everything was top-notch.",
          },
        ].map((review, i) => (
          <div className={styles.testimonialCard} key={i}>
            <img src={review.img} alt={review.name} className={styles.avatar} />
            <h5>{review.name}</h5>
            <p>“{review.text}”</p>
          </div>
        ))}
      </div>
    </section>
  );
}
