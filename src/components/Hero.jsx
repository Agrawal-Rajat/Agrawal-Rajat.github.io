import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import {
  HiOutlineCodeBracket,
  HiOutlineCircleStack,
  HiOutlineChartBar,
  HiOutlineTrophy,
} from "react-icons/hi2";

import AgrawalImage from "../assets/images/Agrawal.webp";

const Hero = () => {
  return (
    <section id="hero" className="hero">

      {/* =====================================
          BACKGROUND DECORATIONS
      ===================================== */}

      <div className="hero-bg hero-bg-1"></div>
      <div className="hero-bg hero-bg-2"></div>
      <div className="hero-bg hero-bg-3"></div>

      <div className="hero-dots hero-dots-1"></div>
      <div className="hero-dots hero-dots-2"></div>

      <div className="container hero-container">

        {/* =====================================
            LEFT SIDE
        ===================================== */}

        <div className="hero-left">

          <div className="hero-circle"></div>

          <div className="hero-image">

            <img
                src={AgrawalImage}
                alt="Rajat Agrawal"
                className="hero-profile"
            />

          </div>

          {/* Floating Cards */}

          <div className="hero-card card-top-left">

            <span className="hero-card-title">
              Clean Code
            </span>

            <h5>95%</h5>

          </div>

          <div className="hero-card card-bottom-left">

            <span className="hero-card-title">
              Database Design
            </span>

            <h5>98%</h5>


          </div>

          <div className="hero-card card-top-right">


            <h5>99.9%</h5>

            <span className="hero-card-title">
              System Uptime
            </span>

            

          </div>

          <div className="hero-card card-middle-right">

            <span className="hero-card-title">
              Problems Solved
            </span>

            <h5>250+</h5>

          </div>

          <div className="hero-card card-bottom-center">

            <span className="hero-card-title">
              Leadership
            </span>

            <h5>3</h5>

          </div>

        </div>

        {/* =====================================
            RIGHT SIDE
        ===================================== */}

        <div className="hero-right">

          <div className="hero-badge">

            <span>Backend Developer</span>

            <span>•</span>

            <span>Problem Solver</span>

            <span>•</span>

            <span>Lifelong Learner</span>

          </div>

          <h1 className="hero-title">

            Rajat{" "}

            <span>

              Agrawal

            </span>

          </h1>

          <h2 className="hero-subtitle">

            Building
            <span> reliable </span>

            backend systems
            <br />

            and
            <span> scalable </span>

            web applications.

          </h2>

          <p className="hero-description">

            I design and build robust APIs,
            backend services, and database systems
            that power modern applications with
            performance, scalability, and clean architecture.

          </p>

          <div className="hero-buttons">

            <button className="btn btn-primary">
              View Projects
            </button>

            <button className="btn btn-secondary">
              View Documents
            </button>

          </div>

          <div className="hero-social">

            <span>Let's Connect</span>

            <div className="hero-social-icons">

              <a href="#">
                <FaGithub />
              </a>

              <a href="#">
                <FaLinkedin />
              </a>

              <a href="#">
                <FaEnvelope />
              </a>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================
          SCROLL INDICATOR
      ===================================== */}

      <div className="hero-scroll">

        <div className="mouse"></div>

        <span>Scroll to explore</span>

      </div>

    </section>
  );
};

export default Hero;    