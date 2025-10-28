import styles from "./Dishes.module.css";
import burgerSmall from "../assets/burger.small.png";
import burgerMedium from "../assets/burger.medium.png";
import burgerLarge from "../assets/burger.large.png";

import chickenSmall from "../assets/chicken.small.png";
import chickenMedium from "../assets/chicken.medium.png";
import chickenLarge from "../assets/chicken.large.png";

import pastaSmall from "../assets/pasta.small.png";
import pastaMedium from "../assets/pasta.medium.png";
import pastaLarge from "../assets/pasta.large.png";

import steakSmall from "../assets/stick.small.png";
import steakMedium from "../assets/stick.medium.png";
import steakLarge from "../assets/stick.large.png";
import { Star } from "lucide-react";

export default function Dishes() {
  return (
    <section id="dishes" className={styles.dishes}>
      <h2>Popular Dishes</h2>
      <div className={styles.dishGrid}>
        {[
          {
            imgSmall: burgerSmall,
            imgMedium: burgerMedium,
            imgLarge: burgerLarge,
            name: "Cheesy Beef Burger",
            price: "$10.9",
          },
          {
            imgSmall: steakSmall,
            imgMedium: steakMedium,
            imgLarge: steakLarge,
            name: "Grilled Ribeye Steak",
            price: "$14.9",
          },
          {
            imgSmall: pastaSmall,
            imgMedium: pastaMedium,
            imgLarge: pastaLarge,
            name: "Creamy Alfredo Pasta",
            price: "$8.9",
          },
          {
            imgSmall: chickenSmall,
            imgMedium: chickenMedium,
            imgLarge: chickenLarge,
            name: "Spicy Chicken Wings",
            price: "$12.9",
          },
        ].map((dish, i) => (
          <div className={styles.dishCard} key={i}>
            <img
              src={dish.imgSmall}
              srcSet={`${dish.imgSmall} 600w, ${dish.imgMedium} 1000w, ${dish.imgLarge} 1200w`}
              sizes="(max-width:600px) 100vw, (max-width:1000px) 75vw, 50vw"
              alt={`${dish.name} image`}
              loading="lazy"
            />
            <h5>{dish.name}</h5>
            <div className={styles.rating}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="#ffb703" color="#ffb703" />
              ))}
            </div>
            <p>{dish.price}</p>
            <a href="#contact" className={styles.btnPrimary}>
              Order Now
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
