import React, { useState } from "react";
import "./Nav.css";
import { AiOutlineMenu } from "react-icons/ai";
import { GrClose } from "react-icons/gr";
import { Link } from "react-router-dom";
import scrollToSection from "../../scrollToSection";

const links = [
  ["About", "About"],
  ["Skills", "Skills"],
  ["Experience", "Experience"],
  ["Projects", "Project"],
  ["Achievements", "Achievement"],
  ["Contact", "Contact"],
];

const Nav = () => {
  const [navOpen, setNavOpen] = useState(false);

  const closeNav = () => setNavOpen(false);
  const handleSectionClick = (event, target) => {
    event.preventDefault();
    closeNav();
    scrollToSection(target);
  };

  return (
    <nav className="Nav" aria-label="Main navigation">
      <Link
        className="nav-brand"
        to="/"
        onClick={(event) => handleSectionClick(event, "Home")}
      >
        <span className="nav-brand-mark" aria-hidden="true">
          P.
        </span>
        <span className="nav-brand-copy">
          <strong>Pradeepkumar</strong>
          <span>Developer portfolio</span>
        </span>
      </Link>
      <button
        className="nav-toggle"
        type="button"
        aria-label={navOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={navOpen}
        aria-controls="primary-navigation"
        onClick={() => setNavOpen((isOpen) => !isOpen)}
      >
        {navOpen ? (
          <GrClose size={22} aria-hidden="true" />
        ) : (
          <AiOutlineMenu size={24} aria-hidden="true" />
        )}
      </button>
      <div
        className={`nav-links${navOpen ? " is-open" : ""}`}
        id="primary-navigation"
      >
        <ul>
          {links.map(([label, target]) => (
            <li key={target}>
              <a
                href={`#${target}`}
                onClick={(event) => handleSectionClick(event, target)}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <Link to="/blog" onClick={closeNav}>
              Blog
            </Link>
          </li>
        </ul>
        <a
          className="nav-resume"
          href="https://drive.google.com/file/d/1H0AZ2Q8G81IHQlhZip6R9JWIWMdaUaYC/view?usp=sharing"
          target="_blank"
          rel="noreferrer"
        >
          Resume <span aria-hidden="true">↗</span>
        </a>
      </div>
    </nav>
  );
};

export default Nav;
