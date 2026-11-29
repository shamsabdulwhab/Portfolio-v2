import Logo from "./Logo.jsx";
import portrait from "../assets/HijabwithDaisies.png";
import lines from "../assets/hero-lines.svg?raw";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" aria-label="Portfolio">
      <div className="hero-gradient">
        <div className="hero-title">
          <h1>Portfolio</h1>
          <Logo className="hero-mark" />
        </div>
      </div>

      <div className="hero-texture" aria-hidden="true" />

      <div className="hero-lines" aria-hidden="true">
        <div
          className="hero-lines-track"
          dangerouslySetInnerHTML={{ __html: lines }}
        />
      </div>

      <img
        className="hero-portrait"
        src={portrait}
        alt="Shams Alqadri, draped in light fabric with daisies"
      />
    </section>
  );
}
