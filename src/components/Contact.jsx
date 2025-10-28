import styles from "./Contact.module.css";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";
export default function Contact() {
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
  );
}
