import React from "react";
import { useReducedMotion } from "framer-motion";
import { Parallax } from "react-parallax";
import img from "../../img/about.jpg";
import "./Introduction.css";
import Nav from "./Nav";
import scrollToSection from "../../scrollToSection";

const Introduction = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Parallax
      className="hero-parallax-scene"
      bgImage={img}
      bgImageAlt=""
      bgImageStyle={{ opacity: 0.1, filter: "grayscale(100%) blur(2px)" }}
      strength={180}
      disabled={prefersReducedMotion}
    >
      <header className="Introduct" id="Home">
        <Nav />
        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" aria-hidden="true" />
              System Engineer · Tata Consultancy Services
            </p>
            <h1>
              Thoughtful software,
              <br />
              <span>built for people.</span>
            </h1>
            <p className="hero-summary">
              I’m a backend-focused software engineer with nearly two years at
              TCS. I build Node.js and TypeScript services, REST and SOAP
              integrations, secure streaming APIs, and AWS serverless
              applications, with additional experience in React and native
              iOS.
            </p>
            <div className="hero-actions">
              <a
                className="button"
                href="#Project"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection("Project");
                }}
              >
                Explore my work <span aria-hidden="true">↘</span>
              </a>
              <a
                className="button button--quiet"
                href="https://drive.google.com/file/d/1H0AZ2Q8G81IHQlhZip6R9JWIWMdaUaYC/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
              >
                View resume <span aria-hidden="true">↗</span>
              </a>
            </div>
            <nav className="hero-socials" aria-label="Social profiles">
              <a
                href="https://github.com/pradeepkumar24rk"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <span aria-hidden="true">/</span>
              <a
                href="https://www.linkedin.com/in/pradeepkumar-r-520520202/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </nav>
          </div>
          <div className="hero-portrait">
            <div className="portrait-frame">
              <img src={img} alt="Pradeepkumar, System Engineer at TCS" />
            </div>
            <p className="portrait-caption">
              <span>Pradeepkumar</span>
              <span>System Engineer · Web · iOS</span>
            </p>
            <span className="portrait-index" aria-hidden="true">
              01 / 06
            </span>
          </div>
        </div>
        <a
          className="scroll-cue"
          href="#About"
          onClick={(event) => {
            event.preventDefault();
            scrollToSection("About");
          }}
        >
          Scroll to discover <span aria-hidden="true">↓</span>
        </a>
      </header>
    </Parallax>
  );
};

export default Introduction;
