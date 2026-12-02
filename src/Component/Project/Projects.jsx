import React from "react";
import { AiFillGithub } from "react-icons/ai";
import { FaPager } from "react-icons/fa";
import { Parallax } from "react-parallax";

const Projects = ({
  index,
  img,
  name,
  describe,
  link,
  demo,
  prefersReducedMotion,
}) => {
  const titleId = `project-title-${index}`;

  return (
    <article className="project-card" aria-labelledby={titleId}>
      <div className="project-image">
        <Parallax
          className="project-preview-parallax"
          bgImage={img}
          bgImageAlt={`${name} project preview`}
          strength={70}
          disabled={prefersReducedMotion}
          lazy
        >
          <div className="project-preview-spacer" aria-hidden="true" />
        </Parallax>
        <span className="project-number" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="project-content">
        <h3 id={titleId}>{name}</h3>
        <p>{describe.trim()}</p>
        <div className="project-links">
          {link && (
            <a href={link} target="_blank" rel="noreferrer">
              <AiFillGithub aria-hidden="true" />
              <span>Source code</span>
            </a>
          )}
          {demo && (
            <a href={demo} target="_blank" rel="noreferrer">
              <FaPager aria-hidden="true" />
              <span>Live project</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default Projects;
