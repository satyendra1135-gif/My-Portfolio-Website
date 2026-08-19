import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "Tailwind.css",
    "bootstrap 5",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "REST API",
    "Socket.IO",
    "Figma",
    "Git",
    "GitHub",
  ];

  const projects = [
    {
      title: "MERN E-Commerce",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
      description:
        "Full-stack e-commerce application with authentication, products, cart, orders and REST APIs.",
      tech: "React • Node • Express • MongoDB",
      github: "https://github.com/",
      live: "#",
    },
    {
      title: "Real-Time Chat App",
      image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a",
      description:
        "Real-time chat application with online users, typing indicator and instant messaging.",
      tech: "React • Node • Socket.IO • MongoDB",
      github: "https://github.com/",
      live: "#",
    },
    {
      title: "Todo CRUD App",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b",
      description:
        "CRUD application where users can create, update, delete and manage their tasks.",
      tech: "React • Node • Express • MongoDB",
      github: "https://github.com/",
      live: "#",
    },
  ];

  return (
    <div className="portfolio">

      {/* Navbar */}

      <nav className="navbar">

        <div className="logo">
          <span>&lt;</span> Satyendra <span>/&gt;</span>
        </div>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

      </nav>

      {/* Hero */}

      <section id="home" className="hero">

        <div className="hero-left">

          <p className="small-title">
            HELLO, I'M
          </p>

          <h1>
            Satyendra Kumar
          </h1>

          <h2>
            MERN <span>Full Stack Developer</span>
          </h2>

          <p className="hero-description">
            I build modern, responsive and scalable web applications
            using React.js, Node.js, Express.js and MongoDB.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="btn primary">
              View Projects
            </a>

            <a
              href="/resume.pdf"
              download
              className="btn secondary"
            >
              Download Resume
            </a>

          </div>

          <div className="social-icons">

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

          </div>

        </div>

        <div className="hero-right">

          <div className="profile-wrapper">

            <div className="profile-border">
              <img
                src="/photo.jpg"
                alt="Satyendra Kumar"
              />
            </div>

          </div>

        </div>

      </section>

      {/* About */}

      <section id="about" className="section">

        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>About Me</h2>
        </div>

        <div className="about-container">

          <div className="about-image">
            <img
              src="/photo.jpg"
              alt="Profile"
            />
          </div>

          <div className="about-content">

            <h3>
              MERN Full Stack Developer
            </h3>

            <p>
              I am a passionate Full Stack Developer focused on
              creating modern and user-friendly web applications.
            </p>

            <p>
              I work with the MERN stack including MongoDB,
              Express.js, React.js and Node.js. I also work with
              Next.js, Figma, REST APIs, authentication and real-time applications.
            </p>

            <div className="about-info">

              <div>
                <strong>Name:</strong>
                <span>Satyendra Kumar</span>
              </div>

              <div>
                <strong>Role:</strong>
                <span>MERN Full Stack Developer</span>
              </div>

              <div>
                <strong>Education:</strong>
                <span>B.Tech ECE</span>
              </div>

              <div>
                <strong>Location:</strong>
                <span>India</span>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Skills */}

      <section id="skills" className="section dark-section">

        <div className="section-heading">
          <p>WHAT I WORK WITH</p>
          <h2>My Skills</h2>
        </div>

        <div className="skills-container">

          {skills.map((skill, index) => (
            <div
              className="skill-card"
              key={index}
            >
              <h3>{skill}</h3>
            </div>
          ))}

        </div>

      </section>

      {/* Projects */}

      <section id="projects" className="section">

        <div className="section-heading">
          <p>MY RECENT WORK</p>
          <h2>Projects</h2>
        </div>

        <div className="projects-container">

          {projects.map((project, index) => (

            <div
              className="project-card"
              key={index}
            >

              <div className="project-image">

                <img
                  src={project.image}
                  alt={project.title}
                />

              </div>

              <div className="project-content">

                <p className="project-number">
                  0{index + 1}
                </p>

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.description}
                </p>

                <span className="tech">
                  {project.tech}
                </span>

                <div className="project-buttons">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>

                  <a href={project.live}>
                    Live Demo
                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Experience */}

      <section
        id="experience"
        className="section dark-section"
      >

        <div className="section-heading">
          <p>MY JOURNEY</p>
          <h2>Experience & Education</h2>
        </div>

        <div className="timeline">

          <div className="timeline-item">

            <div className="timeline-dot"></div>

            <div className="timeline-content">

              <span>Full Stack Development</span>

              <h3>MERN Full Stack Developer</h3>

              <p>
                Worked on modern web applications using
                React.js, Node.js, Express.js, MongoDB, 
                Next.js, Tailwind, Figma, Git and Github
              </p>

            </div>

          </div>

          <div className="timeline-item">

            <div className="timeline-dot"></div>

            <div className="timeline-content">

              <span>Education</span>

              <h3>B.Tech - Electronics & Communication Engineering</h3>

              <p>
                Engineering graduate with interest in
                software development and web technologies.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Contact */}

      <section id="contact" className="section">

        <div className="section-heading">
          <p>GET IN TOUCH</p>
          <h2>Contact Me</h2>
        </div>

        <div className="contact-container">

          <div className="contact-left">

            <h3>
              Let's Build Something Together
            </h3>

            <p>
              I'm open to development opportunities,
              freelance projects and collaborations.
            </p>

            <div className="contact-details">

              <p>
                📧 Satyendra1135@gmail.com
              </p>

              <p>
                📱 +91 7667622779
              </p>

                <p>
                📍 India
              </p>

            </div>

          </div>

          <form className="contact-form">

            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              required
            />

            <input
              type="text"
              placeholder="Subject"
              required
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              required
            ></textarea>

            <button
              type="submit"
              className="btn primary"
            >
              Send Message
            </button>

          </form>

        </div>

      </section>

      {/* Footer */}

      <footer>

        <div className="footer-logo">
          <span>&lt;</span> Satyendra <span>/&gt;</span>
        </div>

        <p>
          MERN Full Stack Developer
        </p>

        <div className="footer-links">

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>

        </div>

        <p className="copyright">
          © 2026 Satyendra Kumar. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}

export default App;