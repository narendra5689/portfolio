import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Narendra Nelluri </span>
            from <span className="purple"> Khammam, India.</span>
            <br />
            I am currently pursuing Btech 3rd Year CSE in CMR Institute Of Technology Hyderabad.
            <br />
            I am passionate about <span className="purple">Full Stack Development</span> and have 
        completed React.js from Udemy. 
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games
            </li>
            <li className="about-activity">
              <ImPointRight /> Writing Tech Blogs
            </li>
            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Narendra</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
