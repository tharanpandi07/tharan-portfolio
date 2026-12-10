
import React from "react";
import "../styles/Education.css";

const educationData = [
  {
    id: "01",
    level: "UNDERGRADUATE",
    degree: "B.Tech",
    course: "Information Technology",
    institution:
      "Dr. M.G.R. Educational and Research Institute",
    score: "7.52",
    scoreLabel: "CGPA",
    status: "CURRENTLY PURSUING",
    year: "2023 — 2027",
    description:
      "Building a strong foundation in software development, programming, database management and modern web technologies.",
  },
  {
    id: "02",
    level: "HIGHER SECONDARY",
    degree: "12th",
    course: "Computer Science",
    institution: "Higher Secondary Education",
    score: "HSC",
    scoreLabel: "EDUCATION",
    status: "COMPLETED",
    year: "COMPLETED",
    description:
      "Developed an initial interest in computer science, mathematics and technology.",
  },
];

function Education() {
  return (
    <section className="education-section" id="education">

      <div className="education-bg-text">EDUCATION</div>

      <div className="education-container">

        {/* Header */}
        <div className="education-header">
          <span className="education-tag">
            <span></span> MY JOURNEY
          </span>

          <h2>
            THE <span>EDUCATION</span>
            <br />
            BEHIND MY JOURNEY.
          </h2>

          <p>
            Every step of learning has shaped the developer
            I am becoming today.
          </p>
        </div>

        {/* Timeline */}
        <div className="education-timeline">

          {educationData.map((item) => (
            <div className="education-card" key={item.id}>

              <div className="education-card-top">
                <span className="education-number">
                  {item.id}
                </span>

                <span className={`education-status ${
                  item.status === "COMPLETED" ? "completed" : ""
                }`}>
                  {item.status}
                </span>
              </div>

              <div className="education-card-content">

                <div className="education-left">
                  <span className="education-level">
                    {item.level}
                  </span>

                  <h3>{item.degree}</h3>

                  <h4>{item.course}</h4>

                  <p className="education-institution">
                    {item.institution}
                  </p>

                  <p className="education-description">
                    {item.description}
                  </p>
                </div>

                <div className="education-right">
                  <div className="education-score">
                    <strong>{item.score}</strong>
                    <span>{item.scoreLabel}</span>
                  </div>

                  <div className="education-year">
                    {item.year}
                  </div>
                </div>

              </div>

              <div className="education-card-line"></div>

            </div>
          ))}

        </div>

        {/* Footer */}
        <div className="education-footer">
          <span>LEARN. BUILD. GROW.</span>
          <span>01 — 02</span>
        </div>

      </div>
    </section>
  );
}

export default Education;
