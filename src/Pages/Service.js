import React from "react";
import "./Service.css";

// 🩺 Import local images from assets
import lab from "../Assets/lab.jpg";
import admissions from "../Assets/admissions.jpg";
import medical from "../Assets/medical.jpg";
import antenatal from "../Assets/antenatal.jpg";
import consultation from "../Assets/consultation.jpg";
import child from "../Assets/child.jpg";
import ortho from "../Assets/ortho.jpg";
import ultrasound from "../Assets/ultrasoun.jpg";
import dental from "../Assets/dental.jpg";

const services = [
  {
    title: "Laboratory Services",
    description:
      "Accurate and reliable lab testing with modern diagnostic equipment.",
    img: lab,
  },
  {
    title: "Admissions",
    description:
      "Comfortable and well-equipped inpatient facilities for quick recovery.",
    img: admissions,
  },
  {
    title: "General Medical Care",
    description:
      "Comprehensive medical attention for patients of all ages.",
    img: medical,
  },
  {
    title: "Antenatal Care",
    description:
      "Quality care and support for expectant mothers throughout pregnancy.",
    img: antenatal,
  },
  {
    title: "Free Medical Consultation",
    description:
      "Get medical advice and basic health check-ups free of charge.",
    img: consultation,
  },
  {
    title: "Child Health",
    description: "Expert care and immunization for infants and children.",
    img: child,
  },
  {
    title: "Orthopaedic Services",
    description:
      "Specialized care for bones, muscles, and joints.",
    img: ortho,
  },
  {
    title: "Ultra-Sound Scan",
    description:
      "Modern imaging for accurate and safe diagnostic results.",
    img: ultrasound,
  },
  {
    title: "Dental Services",
    description:
      "Comprehensive oral health and dental treatments.",
    img: dental,
  },
];

const Service = () => {
  return (
    <div className="service-container">
      <h1 className="service-title">Our Services</h1>
      <div className="service-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="image-container">
              <img src={service.img} alt={service.title} className="service-img" />
            </div>
            <h2 className="service-name">{service.title}</h2>
            <p className="service-desc">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;
