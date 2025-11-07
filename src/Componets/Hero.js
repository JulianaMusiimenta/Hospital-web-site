import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="overlay">
        <div className="hero-text">
          <h1>WELCOME TO:</h1>

          <div className="moving-box">
            <span className="moving-text">
              MAYO MEDICAL CHAMBERS CLINIC BUKUYA
            </span>
          </div>

          <p>
            Your health is our priority. Expert care and modern facilities to
            serve you better.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
