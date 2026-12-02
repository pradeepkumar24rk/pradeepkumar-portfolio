import React from "react";
import "./Experience.css";
import { experience, internships } from "../../data";

const Experience = () => {
  const renderEntry = (item) => (
    <li className="experience-item" key={item.title}>
      <div className="experience-marker" aria-hidden="true" />
      <div className="experience-details">
        <div className="experience-title-row">
          <h3>{item.title}</h3>
          <time>{item.date}</time>
        </div>
        {item.role && (
          <p className="experience-role">
            {item.role}
            {item.employmentType && ` · ${item.employmentType}`}
          </p>
        )}
        {item.projects && (
          <div className="experience-projects">
            {item.projects.map((project) => (
              <article
                className="experience-project"
                key={project.title}
                aria-label={project.title}
              >
                <h4>{project.title}</h4>
                <p className="experience-project-description">
                  {project.description}
                </p>
                <p className="experience-project-stack">
                  {project.technologies.join(" · ")}
                </p>
                <ul className="experience-highlights">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
        {item.highlights && (
          <ul className="experience-highlights internship-highlights">
            {item.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );

  return (
    <section
      className="section experience"
      id="Experience"
      aria-labelledby="experience-title"
    >
      <div className="section-heading">
        <p className="section-kicker">Professional experience</p>
        <h2 id="experience-title">Engineering in practice</h2>
        <p>Backend systems, cloud services, AI workflows, and mobile apps.</p>
      </div>
      <ol className="experience-list">
        {experience.map(renderEntry)}
      </ol>
      <h3 className="experience-subheading">Internships</h3>
      <ol className="experience-list internship-list">
        {internships.map(renderEntry)}
      </ol>
    </section>
  );
};

export default Experience;
