import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import ProjectsSection from "../components/ProjectsSection.jsx";
import Footer from "../components/Footer.jsx";
import "./Home.css";

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (hash === "#projects") {
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        return;
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <>
      <div className="hero-area">
        <Navbar overlay />
        <Hero />
      </div>
      <ProjectsSection />
      <Footer />
    </>
  );
}
