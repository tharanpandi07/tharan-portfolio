import React from "react";
import Navbar from "./Navbar";
import "../styles/Home.css";
import About from "./About";
import Skills from "./Skills";
import Project from "./Projects";
import Education from "./Education";
import Achievements from "./Achievements";
import Contact from "./Contact";
import Footer from "./Footer";
import PortfolioBackground from "./PortfolioBackground";
import useScrollFx from "../scrollFx";
import "../styles/perf.css";

export default function Home() {
  useScrollFx();

  return (
    <>
    {/* EMBER BACKGROUND: one fixed layer behind the whole page */}
    <PortfolioBackground fixed />

    {/* NAVBAR: outside the hero so it stays on top for every section */}
    <Navbar />

    <section className="hero" id="home">

      {/* CORNER DECORATIONS */}
      <div className="hero-corner hero-corner-left"></div>
      <div className="hero-corner hero-corner-right"></div>

      {/* MAIN HERO CONTENT */}
      <div className="hero-content">

        {/* LARGE OUTLINE NAME */}
        <h1 className="hero-name fx-spotlight" aria-label="Tharan">
          <span className="name-wrap" aria-hidden="true">
            <span className="name-extrude">THARAN</span>
            <span className="name-face">THARAN</span>
            <span className="name-sheen">THARAN</span>
            <i className="spark spark-1"></i>
            <i className="spark spark-2"></i>
            <i className="spark spark-3"></i>
          </span>
        </h1>

        {/* BOTTOM SHADE (mobile only, keeps intro text readable) */}
        <div className="hero-scrim"></div>

        {/* CENTER CHARACTER */}
        <div className="character-container">

          <div className="character-aura"></div>

          <img
            src="/character.webp"
            alt="Tharan"
            className="hero-character"
            draggable="false"
          />

        </div>

        {/* INTRODUCTION */}
        <div className="hero-intro">

          <p className="hero-greeting">
            <span>//</span> Hello, I'm
          </p>

          <h2 className="hero-tech">
            JAVA
          </h2>

          <h3 className="hero-role">
            FULL STACK DEVELOPER
          </h3>

        </div>

        {/* SOCIAL MEDIA LINKS */}
        <div className="hero-socials">

          <a
            href="https://github.com/tharanpandi07"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/tharan04?"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M4.98 3.5a2.5 2.5 0 11-.001 5.001A2.5 2.5 0 014.98 3.5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.3c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.8V21h-4z" />
            </svg>
          </a>

          <a
            href="https://www.instagram.com/mr_tharan_tn60?jplx=enJlczlncTY5ZjNy"
            aria-label="Instagram"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="hero-bottom">

          <span>
            PORTFOLIO © 2026
          </span>

          <div className="hero-bottom-line"></div>

          <span>
            DESIGN. DEVELOP. CREATE.
          </span>

        </div>

      </div>

    </section>
    <About />
    <Skills/>
    <Project/>
    <Education/>
    <Achievements/>
    <Contact/>
    <Footer/>
    </>
  );
}