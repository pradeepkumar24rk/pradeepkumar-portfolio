import React from "react";
import { useReducedMotion } from "framer-motion";
import "./Project.css";
import Projects from "./Projects";
import { project } from "../../data";

const Project = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className="section project"
      id="Project"
      aria-labelledby="projects-title"
    >
      <div className="section-heading">
        <p className="section-kicker">Selected work</p>
        <h2 id="projects-title">Projects built with purpose</h2>
        <p>A few things I’ve designed, developed, and learned from.</p>
      </div>
      <div className="project-grid">
        {project.map((item, index) => (
          <Projects
            key={item.name}
            index={index}
            prefersReducedMotion={prefersReducedMotion}
            img={item.img}
            name={item.name}
            describe={item.describe}
            link={item.slink}
            demo={item.demo}
          />
        ))}
      </div>
    </section>
  );
};

export default Project;
