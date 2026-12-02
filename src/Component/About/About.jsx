import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="section about" id="About" aria-labelledby="about-title">
      <div className="about-aside">
        <p className="section-kicker">A little about me</p>
        <h2 id="about-title">
          Curiosity turns into
          <br />
          <span>things people can use.</span>
        </h2>
      </div>
      <div className="about-copy">
        <p>
          I’m Pradeepkumar, a backend-focused software engineer with nearly
          two years of experience building Node.js and TypeScript services,
          REST and SOAP integrations, secure streaming APIs, and AWS
          serverless applications at Tata Consultancy Services.
        </p>
        <p>
          I work with Redis caching, authentication and RBAC, and LLM-based
          agents built with LangChain, LangGraph, and AWS Bedrock. I also bring
          experience building React dashboards and native iOS applications.
        </p>
        <article className="about-education">
          <div>
            <p className="about-education-kicker">Education</p>
            <h3>M. Kumarasamy College of Engineering</h3>
            <p>Bachelor of Engineering, Computer Science and Engineering</p>
          </div>
          <time dateTime="2024">2020 - 2024</time>
        </article>
      </div>
    </section>
  );
};

export default About;
