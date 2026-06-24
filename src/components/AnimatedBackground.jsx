import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "./AnimatedBackground.css";

gsap.registerPlugin(useGSAP);

const SHAPE_CONFIGS = {
  form: {
    count: 5,
    shapes: [
      { width: 400, height: 400, border: "none", background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)", opacity: 0.08 },
      { width: 200, height: 200 },
      { width: 250, height: 250, borderColor: "var(--accent)" },
      { width: 350, height: 350, border: "none", background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)", opacity: 0.06 },
      { width: 180, height: 180, rotate: "45deg" },
    ],
  },
  admin: {
    count: 4,
    shapes: [
      { width: 450, height: 450, border: "none", background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)", opacity: 0.06 },
      { width: 220, height: 220, borderColor: "var(--accent)" },
      { width: 180, height: 180, rotate: "30deg" },
      { width: 250, height: 250, border: "none", background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)", opacity: 0.05 },
    ],
  },
};

function AnimatedBackground({ variant = "form" }) {
  const containerRef = useRef(null);
  const config = SHAPE_CONFIGS[variant] || SHAPE_CONFIGS.form;

  useGSAP(() => {
    gsap.to(".bg-shape", {
      x: () => gsap.utils.random(-140, 140),
      y: () => gsap.utils.random(-110, 110),
      rotation: () => gsap.utils.random(-50, 50),
      scale: () => gsap.utils.random(0.75, 1.25),
      duration: () => gsap.utils.random(5, 11),
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: { each: 0.5, from: "random" },
    });
  }, { scope: containerRef });

  return (
    <div className={`animated-bg animated-bg--${variant}`} ref={containerRef}>
      {Array.from({ length: config.count }, (_, i) => (
        <div key={i} className="bg-shape" style={config.shapes[i]} />
      ))}
    </div>
  );
}

export default AnimatedBackground;
