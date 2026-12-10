import React, { useCallback, useEffect, useState } from "react";
import "../styles/Projects.css";
import projects from "../projectsData";
import ProjectModal from "./ProjectModal";

export default function Project() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);
  const total = projects.length;
  const step = 360 / total;

  useEffect(() => {
    if (paused || openIndex !== null) return undefined;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % total);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [paused, openIndex, total]);

  const go = (direction) => {
    setActive((current) => (current + direction + total) % total);
  };

  // Keep the carousel on whichever project the details are showing
  useEffect(() => {
    if (openIndex !== null) setActive(openIndex);
  }, [openIndex]);

  const openProject = (index) => setOpenIndex(index);

  const closeProject = useCallback(() => setOpenIndex(null), []);

  const navigateProject = useCallback(
    (direction) => {
      setOpenIndex((current) =>
        current === null ? current : (current + direction + total) % total
      );
    },
    [total]
  );

  return (
    <section className="project-showcase" id="projects">
      <div className="project-noise" aria-hidden="true" />
      <div className="project-heading">
        <p className="project-eyebrow"><span /> SELECTED WORKS · 2026</p>
        <h2>MY <em>PROJECTS</em></h2>
        <p className="project-subtitle">
          A collection of ideas brought to life through design & development.
        </p>
      </div>

      <div
        className="project-stage"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
        }}
      >
        <div className="project-glow" aria-hidden="true" />
        <div
          className="project-ring"
          style={{ transform: `rotateY(${-active * step}deg)` }}
        >
          {projects.map((project, index) => {
            const offset = (index - active + total) % total;
            const isActive = offset === 0;
            return (
              <article
                className={`project-card${isActive ? " is-active" : ""}`}
                key={project.slug}
                style={{ transform: `translate(-50%, -50%) rotateY(${index * step}deg) translateZ(var(--ring-radius))` }}
                role="button"
                tabIndex={isActive ? 0 : -1}
                aria-label={`View details of ${project.title}`}
                onClick={() => openProject(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openProject(index);
                  }
                }}
              >
                <div className="project-card-image-wrap">
                  <img src={project.image} alt={project.title} className="project-card-image" />
                  <span className="project-card-number">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
                  {project.status === "upcoming" && <span className="project-card-badge">Upcoming</span>}
                  <span className="project-card-open" aria-hidden="true">↗</span>
                </div>
                <div className="project-card-info">
                  <div>
                    <p>{project.category} <span>·</span> {project.year}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <span className="project-card-arrow">↗</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="project-controls">
        <div className="project-progress" aria-label={`Project ${active + 1} of ${total}`}>
          <span>{String(active + 1).padStart(2, "0")}</span>
          <div className="project-progress-track">
            <div style={{ width: `${((active + 1) / total) * 100}%` }} />
          </div>
          <span>{String(total).padStart(2, "0")}</span>
        </div>
        <div className="project-control-buttons">
          <button type="button" onClick={() => go(-1)} aria-label="Previous project">←</button>
          <button type="button" onClick={() => go(1)} aria-label="Next project">→</button>
        </div>
      </div>
      <p className="project-hint">CLICK A PROJECT TO SEE THE DETAILS</p>

      {openIndex !== null && (
        <ProjectModal
          projects={projects}
          index={openIndex}
          onClose={closeProject}
          onNavigate={navigateProject}
        />
      )}
    </section>
  );
}
