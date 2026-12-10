import React from "react";
import "../styles/Skills.css";

const skillGroups = [
  {
    number: "01",
    title: "Frontend",
    description: "Building responsive and interactive user interfaces.",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js"],
  },
  {
    number: "02",
    title: "Backend",
    description: "Developing application logic and RESTful services.",
    skills: ["Java", "Spring Boot", "REST APIs", "OOP"],
  },
  {
    number: "03",
    title: "Database",
    description: "Working with structured data and database design.",
    skills: ["MySQL", "SQL"],
  },
  {
    number: "04",
    title: "Tools & Workflow",
    description: "Tools I use to build, test, and manage projects.",
    skills: ["Git", "GitHub", "VS Code", "Postman"],
  },
];

const featuredSkills = [
  { name: "Java", level: "Comfortable", width: "78%" },
  { name: "React.js", level: "Learning & building", width: "72%" },
  { name: "MySQL", level: "Strong", width: "82%" },
  { name: "Spring Boot", level: "Developing", width: "58%" },
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <div className="skills-heading">
          <p className="skills-eyebrow"><span /> WHAT I WORK WITH</p>
          <h2>
            MY <span>SKILLS</span>
          </h2>
          <p className="skills-intro">
            Technologies and tools I use to turn ideas into functional,
            user-focused applications.
          </p>
        </div>

        <div className="skills-layout">
          <div className="skills-groups">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.number}>
                <div className="skill-card-top">
                  <span className="skill-number">{group.number}</span>
                  <span className="skill-card-mark">✳</span>
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <aside className="skills-focus">
            <div className="skills-focus-top">
              <span className="focus-dot" />
              <span>CORE TECHNOLOGIES</span>
            </div>
            <h3>
              Learning.
              <br />
              Building.
              <br />
              <em>Improving.</em>
            </h3>
            <p className="focus-description">
              My current focus is strengthening full-stack development
              fundamentals through consistent practice and real projects.
            </p>

            <div className="skill-progress-list">
              {featuredSkills.map((skill) => (
                <div className="skill-progress" key={skill.name}>
                  <div className="skill-progress-label">
                    <span>{skill.name}</span>
                    <small>{skill.level}</small>
                  </div>
                  <div
                    className="skill-progress-track"
                    role="progressbar"
                    aria-label={`${skill.name} learning progress`}
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-valuenow={parseInt(skill.width, 10)}
                  >
                    <span style={{ width: skill.width }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="skills-signature">
              <span>THARAN</span>
              <span>FULL STACK DEVELOPER</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
