import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import "./ServicesPage.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const services = [
  { name: "Just a Cut", price: "60", desc: "Precision scissor & clipper cut with wash included." },
  { name: "Cut & Facial Wash", price: "85", desc: "Full haircut plus professional facial cleansing." },
  { name: "Cut & Face Mask", price: "95", desc: "Custom haircut paired with a hydrating or purifying mask." },
  { name: "Cut & Beard Sculpt", price: "100", desc: "Fresh haircut plus beard shaping with hot towel finish." },
  { name: "Classic Haircut", price: "85", desc: "Precision scissor & clipper cut, styled to perfection." },
  { name: "Beard Trim", price: "50", desc: "Shape, line-up, and detail your beard with hot towel finish." },
  { name: "Haircut & Beard", price: "120", desc: "Full grooming package — fresh cut and beard sculpt." },
  { name: "Hot Shave", price: "70", desc: "Straight razor shave with steam towel and aftershave." },
  { name: "Kids Cut", price: "60", desc: "Quick, gentle cut for ages 12 and under." },
  { name: "Line-Up", price: "40", desc: "Edge-up and shape-up for a crisp, clean look." },
];

function ServicesPage() {
  const sectionRef = useRef(null);

  useGSAP(() => {
    gsap.from(".services-hero-title", { y: 40, opacity: 0, duration: 1.2, ease: "power4.out" });
    gsap.from(".services-hero-sub", { y: 20, opacity: 0, duration: 1, delay: 0.3, ease: "power3.out" });

    gsap.from(".service-card", {
      y: 30,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: { trigger: ".services-list", start: "top 85%" },
    });
  }, { scope: sectionRef });

  return (
    <div className="services-page" ref={sectionRef}>
      <section className="services-hero">
        <div className="services-hero-overlay" />
        <div className="services-hero-content">
          <h1 className="services-hero-title">Services &amp; Pricing</h1>
          <p className="services-hero-sub">
            Premium grooming crafted with precision. Every service tailored to you.
          </p>
        </div>
      </section>

      <section className="services-section">
        <div className="services-inner">
          <div className="services-list">
            {services.map((s, i) => (
              <div key={i} className="service-card">
                <div className="service-card-left">
                  <span className="service-number">{String(i + 1).padStart(2, "0")}</span>
                  <div className="service-info">
                    <h3 className="service-name">{s.name}</h3>
                    <p className="service-desc">{s.desc}</p>
                  </div>
                </div>
                <div className="service-card-right">
                  <span className="service-price">Bs. {s.price}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="services-cta">
            <p>Ready for a fresh look?</p>
            <Link to="/reserve" className="services-btn">Book Appointment</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServicesPage;
