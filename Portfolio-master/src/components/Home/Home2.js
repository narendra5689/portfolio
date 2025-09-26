import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiOutlineTwitter,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I am <span className="purple">NELLURI Narendra</span>, a 
              <span className="purple"> 3rd-year student</span> pursuing my degree in 
              <span className="purple"> Maths and Computing</span>.
              <br />
              <br />
              I am passionate about{" "}
              <i>
                <b className="purple">Full Stack Development</b>
              </i>{" "}
              and enjoy building modern, user-friendly{" "}
              <i>
                <b className="purple">web applications</b>
              </i>.
              <br />
              <br />
              My technical skills include{" "}
              <i>
                <b className="purple"> C++, JavaScript, and Node.js </b>
              </i>{" "}
              along with frameworks like{" "}
              <i>
                <b className="purple">React.js and Next.js</b>
              </i>.
              <br />
              <br />
              I have also completed projects using{" "}
              <b className="purple">Firebase, Node.js, and ImageBB</b>, 
              which helped me strengthen my knowledge in{" "}
              <i>
                <b className="purple">frontend and backend development</b>
              </i>.
              <br />
              <br />
              Beyond academics, I am always eager to{" "}
              <b className="purple">learn, build, and grow</b> by working on
              real-world projects and contributing to impactful solutions.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/narendra5689/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/narendra-nelluri-56142634b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app "
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
