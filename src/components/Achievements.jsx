
import React from "react";
import {
  Trophy,
  Code2,
  Users,
  GraduationCap,
  BriefcaseBusiness,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";

import "../styles/Achievements.css";

const achievements = [
  {
    id: "01",
    category: "WEB DEVELOPMENT",
    title: "Sparkle'26 Website",
    description:
      "Designed and developed the official website for Sparkle'26, a national-level technical symposium, creating a digital platform for event information and registrations.",
    year: "2026",
    highlight: "WEBSITE DEVELOPMENT",
    image: "/images/sparkle-event.webp",
    imageAlt: "Sparkle'26 event showcase",
    icon: Code2,
    type: "PROJECT",
  },
  {
    id: "02",
    category: "COMPETITION",
    title: "Red Hat First Prize",
    description:
      "Achieved First Prize in a Red Hat-related competition, recognizing my participation and performance.",
    year: "2026",
    highlight: "FIRST PRIZE",
    image: "/images/redhat-first-prize.webp",
    imageAlt: "Receiving a prize at an award ceremony",
    icon: Trophy,
    type: "AWARD",
  },
  {
    id: "03",
    category: "LEADERSHIP",
    title: "Overall Student Coordinator",
    description:
      "Served as the Overall Student Coordinator for Sparkle'26, contributing to event coordination and student team management.",
    year: "2026",
    highlight: "STUDENT LEADERSHIP",
    image: "/images/overall-coordinator.webp",
    imageAlt: "Overall Student Coordinator poster",
    icon: Users,
    type: "LEADERSHIP",
  },
  {
    id: "04",
    category: "CERTIFICATION",
    title: "Web Development Training",
    description:
      "Successfully completed a Web Development training program at SkillVertex, covering fundamental concepts and applications.",
    year: "2024",
    highlight: "COURSE COMPLETION",
    icon: GraduationCap,
    type: "TRAINING",
    certificate: "/certificates/skillvertex-training.pdf",
    duration: "05 DEC 2023 — 05 JAN 2024",
  },
  {
    id: "05",
    category: "INTERNSHIP",
    title: "Web Development Internship",
    description:
      "Completed the SkillVertex Web Development course covering HTML, CSS, JavaScript, server-side scripting and database integration.",
    year: "2024",
    highlight: "INTERNSHIP COMPLETION",
    icon: BriefcaseBusiness,
    type: "INTERNSHIP",
    certificate: "/certificates/skillvertex-internship.pdf",
    duration: "05 JAN 2024 — 05 FEB 2024",
  },
];

function Achievements() {
  return (
    <section className="achievements-section" id="achievements">

      <div className="achievements-bg-text">
        ACHIEVEMENTS
      </div>

      <div className="achievements-container">

        {/* HEADER */}
        <div className="achievements-header">

          <span className="achievements-label">
            <span className="achievement-dot"></span>
            MY MILESTONES & RECOGNITION
          </span>

          <h2>
            TURNING IDEAS
            <br />
            INTO <span>ACHIEVEMENTS.</span>
          </h2>

          <p>
            A collection of experiences, recognitions and
            milestones that shaped my journey as a developer
            and student leader.
          </p>

        </div>

        {/* ACHIEVEMENT GRID */}
        <div className="achievements-grid">

          {achievements.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="achievement-card"
                key={item.id}
              >

                {/* IMAGE */}
                {item.image && (
                  <div className="achievement-image">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                    />

                    <span className="achievement-image-number">
                      / {item.id}
                    </span>

                    <span className="achievement-image-type">
                      {item.type}
                    </span>
                  </div>
                )}

                {/* CERTIFICATE PLACEHOLDER */}
                {!item.image && (
                  <div className="achievement-certificate-visual">
                    <div className="certificate-icon">
                      <Icon size={38} />
                    </div>

                    <span className="achievement-image-number">
                      / {item.id}
                    </span>

                    <span className="achievement-image-type">
                      {item.type}
                    </span>

                    <div className="certificate-watermark">
                      CERTIFIED
                    </div>
                  </div>
                )}

                {/* CONTENT */}
                <div className="achievement-card-content">

                  <div className="achievement-category">
                    {item.category}
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  {item.duration && (
                    <div className="achievement-duration">
                      {item.duration}
                    </div>
                  )}

                </div>

                {/* FOOTER */}
                <div className="achievement-card-bottom">

                  <div className="achievement-card-icon">
                    <Icon size={17} />
                  </div>

                  <span className="achievement-highlight">
                    {item.highlight}
                  </span>

                  <span className="achievement-year">
                    {item.year}
                  </span>

                  {item.certificate && (
                    <a
                      href={item.certificate}
                      target="_blank"
                      rel="noreferrer"
                      className="achievement-view"
                      aria-label={`View ${item.title} certificate`}
                      title="View certificate"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}

                  {item.image && (
                    <ArrowUpRight
                      size={19}
                      className="achievement-arrow"
                    />
                  )}

                </div>

                <div className="achievement-card-line"></div>

              </article>
            );
          })}

        </div>

        {/* FOOTER */}
        <div className="achievements-footer">

          <div>
            <span className="footer-line"></span>
            <p>EVERY MILESTONE MATTERS.</p>
          </div>

          <span>01 — 05 / ACHIEVEMENTS</span>

        </div>

      </div>

    </section>
  );
}

export default Achievements;
