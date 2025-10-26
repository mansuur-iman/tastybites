import styles from "./App.module.css";
import heroSmall from "./assets/hero1.small.png";
import heroMedium from "./assets/hero1.medium.png";
import heroLarge from "./assets/hero1.large.png";

import burgerSmall from "./assets/burger.small.png";
import burgerMedium from "./assets/burger.medium.png";
import burgerLarge from "./assets/burger.large.png";

import chickenSmall from "./assets/chicken.small.png";
import chickenMedium from "./assets/chicken.medium.png";
import chickenLarge from "./assets/chicken.large.png";

import pastaSmall from "./assets/pasta.small.png";
import pastaMedium from "./assets/pasta.medium.png";
import pastaLarge from "./assets/pasta.large.png";

import steakSmall from "./assets/stick.small.png";
import steakMedium from "./assets/stick.medium.png";
import steakLarge from "./assets/stick.large.png";

import michaelAvatar from "./assets/michel.jpg";
import sarahAvatar from "./assets/sarah.jpg";
import emilyAvatar from "./assets/emily.jpg";

import experienceSmall from "./assets/experience.small.jpg";
import experienceMedium from "./assets/experience.medium.jpg";
import experienceLarge from "./assets/experience.large.jpg";

import {
  Phone,
  Mail,
  MapPin,
  Star,
  Instagram,
  Facebook,
  Twitter,
  Menu,
  X,
  Leaf,
  Clock,
  Utensils,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";

function App() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };
  return (
    <>
      {/* NAVBAR */}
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

      {/* HERO */}
      <section id="hero" className={styles.hero}>
        <div className={styles.intro}>
          <h1>
            Experience the{" "}
            <span className={styles.highlight}>Taste of Perfection</span>
          </h1>
          <p>
            Discover handcrafted meals made with passion, premium ingredients,
            and a touch of culinary artistry. Every bite is a story of flavor
            and care.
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

      {/* ABOUT */}
      <section id="about" className={styles.about}>
        <div className={styles.aboutText}>
          <h3>Crafted with Passion, Served with Perfection</h3>
          <p>
            At <span className={styles.highlight}>TastBites</span>, we believe
            every dish tells a story — from handpicked ingredients to the final
            garnish on your plate. Our chefs pour their heart and creativity
            into every meal to bring you a truly unforgettable dining
            experience.
          </p>
          <p>
            Whether you’re joining us for a casual lunch or a romantic dinner,
            we aim to make each moment special, combining world-class flavor
            with warm, welcoming service.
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

      {/* WHY CHOOSE US */}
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
              Delicious food doesn’t have to wait. We deliver quality and speed
              in every order.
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

      {/* DISHES */}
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

      {/* TESTIMONIALS */}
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
              <img
                src={review.img}
                alt={review.name}
                className={styles.avatar}
              />
              <h5>{review.name}</h5>
              <p>“{review.text}”</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className={styles.contact}>
        <h2>Contact Us</h2>
        <div className={styles.contactContent}>
          <div className={styles.info}>
            <p>
              Have questions, feedback, or want to make a reservation? We’d love
              to hear from you!
            </p>
            <ul>
              <li>
                <MapPin /> 123 Flavor Street, Nairobi
              </li>
              <li>
                <Phone /> +254 712 345 678
              </li>
              <li>
                <Mail /> hello@tastbites.com
              </li>
            </ul>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button
              type="submit"
              className={styles.btnPrimary}
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p className={styles.success}> Message sent successfully!</p>
            )}
          </form>
        </div>

        {/* Floating WhatsApp Button */}
        <a
          href="https://wa.me/254746529997"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.whatsappBtn}
          aria-label="Chat with us on WhatsApp"
        >
          <MessageCircle size={28} strokeWidth={2} />
        </a>
      </section>

      {/* FOOTER */}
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
          <p>
            &copy; {new Date().getFullYear()} TastBites. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
