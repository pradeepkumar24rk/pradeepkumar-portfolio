import React from "react";
import "./Achievement.css";
// import { motion } from "framer-motion";
import Slider from "./Slider";

const Achievement = () => {
  return (
    <section
      className="section Achievement"
      id="Achievement"
      aria-labelledby="achievement-title"
    >
      <div className="section-heading">
        <p className="section-kicker">Learning beyond the screen</p>
        <h2 id="achievement-title">Achievements & learning</h2>
        <p>Certificates and milestones from the journey so far.</p>
      </div>
      <Slider />
    </section>
  );
};

export default Achievement;
