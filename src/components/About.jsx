
import React from "react";
import "../styles/About.css";

export default function About() {
  const technologies = [
    "Java",
    "React.js",
    "Spring Boot",
    "JavaScript",
    "MySQL",
    "PostgreSQL",
    "REST API",
    "Git & GitHub",
  ];

  const highlights = [
    { number: "05+", label: "Projects Built" },
    { number: "01", label: "Internship Experience" },
    { number: "B.Tech", label: "Information Technology" },
  ];

  return (
    <section className="about-section" id="about">

      {/* BACKGROUND */}
      <div className="about-bg"></div>
      <div className="about-overlay"></div>
      <div className="about-glow"></div>

      <div className="about-container">

        {/* LEFT CONTENT */}
        <div className="about-main">

          <span className="about-eyebrow">
            <span>//</span> WHO I AM
          </span>

          <h2 className="about-title">
            Turning ideas into
            <span> digital solutions.</span>
          </h2>

          <div className="about-description">

            <p>
              I'm <strong>Tharan</strong>, a B.Tech Information
              Technology student with a strong interest in
              Full Stack Development and software engineering.
            </p>

            <p>
              I work with technologies like
              <strong> Java, React.js, and Spring Boot </strong>
              to develop responsive web applications and
              practical software solutions. I enjoy building
              user-friendly interfaces, integrating REST APIs,
              and working with relational databases.
            </p>

            <p>
              Through projects like <strong>SPARKLE'26</strong>,
              Smart Talent Exposure Platform, and Blood Bank
              Management System, I've gained hands-on experience
              in frontend and backend development.
            </p>

            <p>
              My goal is to continuously improve my technical
              skills and contribute to building reliable,
              scalable, and impactful software applications.
            </p>

          </div>

          <a href="#projects" className="about-btn">
            EXPLORE MY PROJECTS <span>↗</span>
          </a>

        </div>

        {/* RIGHT PROFILE */}
        <div className="about-side">

          <div className="about-profile-card">

            <div className="about-card-top">
              <span className="about-status"></span>
              DEVELOPER PROFILE
            </div>

            {/* CHARACTER IMAGE */}
            <div className="about-character">
              <div className="about-character-glow"></div>

              <img
                src="/character.webp"
                alt="Tharan - Full Stack Developer"
                className="about-character-img"
              />

              <span className="about-character-label">
                DEVELOPER
              </span>
            </div>

            <div className="about-profile-info">
              <h3>P. THARAN</h3>
              <p>Full Stack Developer</p>
            </div>

            <div className="about-card-line"></div>

            <div className="about-details">

              <div>
                <span>EDUCATION</span>
                <strong>B.Tech IT</strong>
              </div>

              <div>
                <span>LOCATION</span>
                <strong>Chennai, India</strong>
              </div>

              <div>
                <span>FOCUS</span>
                <strong>Software Development</strong>
              </div>

            </div>

          </div>

          {/* TECHNOLOGY CARD */}
          <div className="about-tech-card">

            <span className="about-eyebrow">
              TECH STACK
            </span>

            <div className="about-tech-list">
              {technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

          </div>

        </div>

        {/* HIGHLIGHTS */}
        <div className="about-highlights">

          {highlights.map((item) => (
            <div className="about-highlight" key={item.label}>
              <h3>{item.number}</h3>
              <p>{item.label}</p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
