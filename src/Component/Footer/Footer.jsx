import React from "react";
import { GrInstagram } from "react-icons/gr";
import { ImLinkedin } from "react-icons/im";
import { BsGithub } from "react-icons/bs";
import { Link } from "react-router-dom";
import "./Footer.css";
import scrollToSection from "../../scrollToSection";

const Footer = () => {
  return (
    <footer className="footer">
      <Link
        className="footer-brand"
        to="/"
        onClick={() => scrollToSection("Home")}
      >
        Pradeepkumar<span>.</span>
      </Link>
      <a className="f-email" href="mailto:pradeepkumar24rk@gmail.com">
        pradeepkumar24rk@gmail.com
      </a>
      <nav className="f-icon" aria-label="Social profiles">
        <a
          href="https://www.instagram.com/looping__designer/?next=%2F"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
        >
          <GrInstagram aria-hidden="true" />
        </a>
        <a
          href="https://www.linkedin.com/in/pradeepkumar-r-520520202/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <ImLinkedin aria-hidden="true" />
        </a>
        <a
          href="https://github.com/pradeepkumar24rk"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <BsGithub aria-hidden="true" />
        </a>
      </nav>
      <p className="footer-note">
        Designed & built by Pradeepkumar · {new Date().getFullYear()}
      </p>
    </footer>
  );
};

export default Footer;
