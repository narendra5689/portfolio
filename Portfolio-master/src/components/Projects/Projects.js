import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import editor from "../../Assets/Projects/Offline.png";
import bitsOfCode from "../../Assets/Projects/blog.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
  <ProjectCard
    imgPath={bitsOfCode}
    isBlog={false}
    title="Blogger's-Stop"
    description="A full-stack blogging platform built with Next.js, Firebase, and Tailwind CSS. It allows users to create, edit, and share blogs seamlessly with markdown support, responsive UI, and dark mode."
    ghLink="https://github.com/narendra5689/Bloggers-Stop"
    demoLink="https://bloggers-stop.vercel.app/"
  />
</Col>

<Col md={4} className="project-card">
  <ProjectCard
    imgPath={editor} 
    isBlog={false}
    title="Offline Orbit"
    description="An offline messaging application that leverages intranet connectivity to enable communication without internet access. Designed for reliable messaging in closed networks such as campuses and workplaces."
    ghLink="https://github.com/YOUR_GITHUB_USERNAME/offline-orbit"

  />
</Col>

        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
