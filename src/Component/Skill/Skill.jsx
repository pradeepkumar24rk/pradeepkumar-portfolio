import React from "react";
import "./Skill.css";
import { HiBadgeCheck } from "react-icons/hi";

const skillGroups = [
  {
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "Java", "Swift"],
  },
  {
    title: "Backend & APIs",
    skills: [
      "Node.js (Streams)",
      "Express.js",
      "Fastify",
      "REST",
      "SOAP",
      "GraphQL",
      "Webhooks",
      "RPC",
      "Socket.io",
    ],
  },
  {
    title: "Databases & caching",
    skills: ["MySQL", "MongoDB", "DynamoDB", "Redis", "Prisma"],
  },
  {
    title: "Cloud & AI",
    skills: [
      "AWS Lambda",
      "API Gateway",
      "Amazon S3",
      "CloudWatch",
      "AWS Bedrock",
      "LLMs",
      "LangChain",
      "LangGraph",
      "Prompt Engineering",
    ],
  },
  {
    title: "Security",
    skills: ["Microsoft Authentication", "Role-Based Access Control (RBAC)"],
  },
  {
    title: "Frontend & mobile",
    skills: [
      "React.js",
      "Next.js",
      "Redux",
      "Tailwind CSS",
      "Swift",
      "SwiftUI",
      "UIKit",
      "React Native",
    ],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Bitbucket", "Docker"],
  },
  {
    title: "Familiar with",
    familiar: true,
    skills: ["Elasticsearch", "Apache Kafka", "RabbitMQ"],
  },
];

const Skill = () => {
  return (
    <section className="section skill" id="Skills" aria-labelledby="skills-title">
      <div className="section-heading">
        <p className="section-kicker">Tools I work with</p>
        <h2 id="skills-title">Skills & technologies</h2>
        <p>Technologies from backend, cloud, AI, frontend, and mobile development.</p>
      </div>
      <div className="skill-body">
        {skillGroups.map((group) => (
          <article
            className={`skill-card${group.familiar ? " skill-card--familiar" : ""}`}
            key={group.title}
          >
            <h3>{group.title}</h3>
            <ul className="skill-list">
              {group.skills.map((skill) => (
                <li key={skill}>
                  <HiBadgeCheck aria-hidden="true" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Skill;
