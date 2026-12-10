
import React from "react";
import {
  Github,
  Linkedin,
  Instagram,
  ArrowUp,
  ArrowUpRight,
  Heart,
} from "lucide-react";

import "../styles/Footer.css";

function Footer() {

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "HOME", id: "home" },
    { name: "ABOUT", id: "about" },
    { name: "SKILLS", id: "skills" },
    { name: "PROJECTS", id: "projects" },
    { name: "EDUCATION", id: "education" },
    { name: "ACHIEVEMENTS", id: "achievements" },
    { name: "CONTACT", id: "contact" },
  ];

  const socials = [
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com/tharanpandi07",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://linkedin.com/in/tharan04",
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://www.instagram.com/mr_tharan_tn60?jplx=enJlczlncTY5ZjNy",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <footer className="portfolio-footer">

      <div className="footer-container">

        {/* TOP SECTION */}
        <div className="footer-top">

          <div className="footer-brand">

            <a
              href="#home"
              className="footer-logo"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
            >
              THARAN<span>.</span>
            </a>

            <p>
              Building digital experiences through
              creativity, code and innovation.
            </p>

            <div className="footer-socials">

              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    href={social.url}
                    key={social.name}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    title={social.name}
                  >
                    <Icon size={19} />
                  </a>
                );
              })}

            </div>

          </div>

          {/* QUICK LINKS */}
          <div className="footer-links">

            <h3>QUICK LINKS</h3>

            {quickLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
              >
                {link.name}
                <ArrowUpRight size={13} />
              </button>
            ))}

          </div>

          {/* CONTACT */}
          <div className="footer-contact">

            <h3>LET'S CONNECT</h3>

            <p>
              Have an idea or opportunity?
              Let's build something amazing together.
            </p>

            <a href="mailto:tharanpandi07@gmail.com">
              tharanpandi07@gmail.com
              <ArrowUpRight size={17} />
            </a>

            <span className="footer-availability">
              <span></span>
              OPEN TO OPPORTUNITIES
            </span>

          </div>

        </div>

        {/* LARGE TEXT */}
        <div className="footer-big-text">
          THARAN<span></span>
        </div>

        {/* BOTTOM */}
        <div className="footer-bottom">

          <div className="footer-copyright">
            PORTFOLIO © {currentYear} THARAN P
          </div>

          <div className="footer-made">
            DESIGNED & DEVELOPED WITH
            <Heart size={13} fill="currentColor" />
            BY THARAN
          </div>

          <button
            className="footer-back-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            BACK TO TOP
            <ArrowUp size={17} />
          </button>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
