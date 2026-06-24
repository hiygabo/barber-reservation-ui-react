import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import "./WelcomePage.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function WelcomePage() {
  const heroRef = useRef(null);

  useGSAP(() => {
    gsap.from(".hero-title", { y: -60, opacity: 0, duration: 1.2, ease: "power4.out" });
    gsap.from(".hero-sub", { y: 30, opacity: 0, duration: 1, delay: 0.3, ease: "power3.out" });
    gsap.from(".hero-cta", { y: 20, opacity: 0, duration: 0.8, delay: 0.6, ease: "power3.out" });

    gsap.from(".section-title", {
      y: 30,
      opacity: 0,
      stagger: 0.3,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: ".section-title", start: "top 85%" },
    });

    gsap.from(".about-content", {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: ".about-section", start: "top 80%" },
    });

    gsap.from(".contact-item", {
      y: 20,
      opacity: 0,
      stagger: 0.15,
      duration: 0.6,
      ease: "power3.out",
      scrollTrigger: { trigger: ".contact-section", start: "top 80%" },
    });
  }, { scope: heroRef });

  return (
    <div className="welcome-page" ref={heroRef}>
      <section className="hero-section">
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="hero-title">BARBER STUDIO</h1>
          <img src={logo} alt="Barber Studio" className="hero-logo" />
          <p className="hero-sub">Where precision meets style. Book your spot today.</p>
          <Link to="/reserve" className="hero-cta">BOOK NOW</Link>
        </div>
      </section>

      <section className="about-section">
        <div className="section-inner">
          <h2 className="section-title">ABOUT US</h2>
          <div className="about-content">
            <p>
              Founded in 2020, Barber Studio is built on tradition and executed with
              modern precision. Every cut, shave, and trim is crafted by master barbers
              who treat your look as seriously as you do.
            </p>
            <p>
              Walk in as a client, leave as family. We use premium products, sterilised
              tools, and tailor every service to your face shape, hair type, and
              personal style.
            </p>
          </div>
        </div>
      </section>
      <section className="contact-section">
        <div className="section-inner">
          <h2 className="section-title">CONTACT</h2>
          <div className="contact-grid">
            <div className="contact-item">
              <div className="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div className="contact-body">
                <strong>Address</strong>
                <p>123 Main Street, Downtown</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <div className="contact-body">
                <strong>Phone</strong>
                <p>(555) 123-4567</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <div className="contact-body">
                <strong>Hours</strong>
                <p>Mon–Sat: 9am – 7pm<br />Sun: 10am – 4pm</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default WelcomePage;
