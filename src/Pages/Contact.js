import React from "react";
import "./Contact.css";
import { FaWhatsapp } from "react-icons/fa"; // ✅ icon library

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">
        <h2>Contact Us</h2>
        <p>
          Get in touch with Mayo Medical Chambers Bukuya — we’re here to care for
          you and your loved ones.
        </p>

        <div className="contact-content">
          {/* 📨 Contact Form */}
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea rows="5" placeholder="Your Message" required></textarea>
            <button type="submit">Send Message</button>
          </form>

          {/* 📍 Contact Info */}
          <div className="contact-info">
            <h3>Reach Us At</h3>
            <p><strong>📍 Address:</strong> Bukuya Town Council, Kasanda District, Uganda</p>
            <p><strong>📞 Phone:</strong> +256 777720522</p>
            <p><strong>✉️ Email:</strong> info@mayomedicalchambers.com</p>

            {/* ✅ WhatsApp Button */}
            <a
              href="https://wa.me/0777720522"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              <FaWhatsapp className="whatsapp-icon" /> Chat on WhatsApp
            </a>

            {/* ✅ Google Map for Bukuya, Kasanda District */}
            <iframe
              title="Bukuya Town Council Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.5234897990467!2d31.940329074962334!3d0.49151236381455773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177baf05eb89dcb1%3A0xb78bc940df7e6720!2sBukuya%20Town%20Council!5e0!3m2!1sen!2sug!4v1730000000000!5m2!1sen!2sug"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
