import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import "../styles/ProjectModal.css";

function LinkButton({ href, label }) {
  if (!href) {
    return (
      <span className="pm-link is-disabled" aria-disabled="true">
        {label}
      </span>
    );
  }
  return (
    <a className="pm-link" href={href} target="_blank" rel="noreferrer">
      {label}
    </a>
  );
}

export default function ProjectModal({ projects, index, onClose, onNavigate }) {
  const closeRef = useRef(null);
  const bodyRef = useRef(null);
  const project = projects[index];
  const total = projects.length;
  const isUpcoming = project.status === "upcoming";

  // Lock page scroll, close on Esc, arrow keys to switch project, restore focus on close
  useEffect(() => {
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onNavigate(-1);
      if (event.key === "ArrowRight") onNavigate(1);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      if (trigger && typeof trigger.focus === "function") trigger.focus();
    };
  }, [onClose, onNavigate]);

  // Start at the top whenever the project changes
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [index]);

  return createPortal(
    <div className="pm-backdrop" onClick={onClose}>
      <div
        className="pm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="pm-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          ×
        </button>

        <div className="pm-media">
          <img src={project.image} alt={`${project.title} poster`} />
        </div>

        <div className="pm-body" ref={bodyRef}>
          <div className="pm-meta-row">
            <p className="pm-category">
              {project.category} · {project.year}
            </p>
            <span className={`pm-status${isUpcoming ? " is-upcoming" : ""}`}>
              {isUpcoming ? "Upcoming" : "Completed"}
            </span>
          </div>

          <h3 id="pm-title">{project.title}</h3>
          <p className="pm-tagline">{project.tagline}</p>
          <p className="pm-overview">{project.overview}</p>

          <dl className="pm-facts">
            <div>
              <dt>My role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{project.timeline}</dd>
            </div>
          </dl>

          <h4>Tech stack</h4>
          <ul className="pm-chips">
            {project.tech.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h4>{isUpcoming ? "Planned features" : "Key features"}</h4>
          <ul className="pm-features">
            {project.features.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="pm-actions">
            {isUpcoming ? (
              <p className="pm-soon">This project is still in progress. Details will be added soon.</p>
            ) : (
              <>
                <LinkButton href={project.links.live} label="Live demo" />
                <LinkButton href={project.links.github} label="Source code" />
              </>
            )}
          </div>

          <div className="pm-nav">
            <button type="button" onClick={() => onNavigate(-1)} aria-label="Previous project">
              ← Previous
            </button>
            <span>
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button type="button" onClick={() => onNavigate(1)} aria-label="Next project">
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
