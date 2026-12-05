
import './App.css';

const skills = {
  "Programming Languages": ["Python", "Java", "C", "JavaScript"],
  "Web Development": ["HTML", "CSS", "React.js", "Node.js", "Express.js"],
  "Machine Learning": [
    "Scikit-learn",
    "XGBoost",
    "Random Forest",
    "Pandas",
    "NumPy",
    "SHAP"
  ],
  "Databases & Tools": ["MongoDB", "SQL", "Git", "GitHub", "Power BI"]
};

const projects = [
  {
    number: "01",
    title: "Great Masqueraders",
    category: "Machine Learning · Healthcare AI",
    description:
      "An AI-based research project focused on differentiating autoimmune diseases and their mimics using clinical and laboratory features.",
    contributions: [
      "Data preprocessing and model development",
      "Model evaluation using cross-validation",
      "SHAP-based interpretation and counterfactual analysis"
    ],
    technologies: ["Python", "Scikit-learn", "XGBoost", "SHAP", "Power BI"]
  },
  {
    number: "02",
    title: "Ambulance Monitoring System",
    category: "Web Development",
    description:
      "A web-based system designed to support ambulance monitoring and hospital coordination.",
    contributions: [
      "Integrated Google Maps for ambulance monitoring",
      "Implemented speed and distance calculations",
      "Developed hospital notification functionality after patient arrival"
    ],
    technologies: ["JavaScript", "Google Maps API"]
  }
];

function App() {
  return (
    <div>
      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">AKILAN<span>.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          className="nav-resume"
          href="/Akilan_Resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Resume ↗
        </a>
      </nav>

      {/* Hero */}
      <section className="hero section" id="home">
        <div className="hero-content">
          <p className="eyebrow">
            COMPUTER SCIENCE & MEDICAL ENGINEERING STUDENT
          </p>

          <h1>
            Hi, I'm <span>Akilan.</span>
            <br />
            I build technology
            <br />
            to solve problems.
          </h1>

          <p className="hero-description">
            Interested in software development, machine learning
            and healthcare technology. I enjoy learning, building
            and exploring practical solutions through technology.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button primary">
              Explore Projects ↗
            </a>
            <a href="#contact" className="button secondary">
              Get in Touch
            </a>
          </div>

          <div className="hero-status">
            <span className="status-dot"></span>
            Open to Internship Opportunities
          </div>
        </div>

        <div className="hero-card">
          <div className="hero-card-top">
            <span>MY INTERESTS</span>
            <span>01 — 04</span>
          </div>
          <div className="interest-item">
            <span>01</span>
            <strong>Software Development</strong>
          </div>
          <div className="interest-item">
            <span>02</span>
            <strong>Machine Learning</strong>
          </div>
          <div className="interest-item">
            <span>03</span>
            <strong>Healthcare Technology</strong>
          </div>
          <div className="interest-item">
            <span>04</span>
            <strong>Problem Solving</strong>
          </div>
          <p className="card-note">Learning continuously. Building consistently.</p>
        </div>
      </section>

      {/* About */}
      <section className="section about-section" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 / ABOUT</p>
          <h2>A little about me.</h2>
        </div>

        <div className="about-grid">
          <p className="about-lead">
            I am a Computer Science and Medical Engineering student
            interested in building practical technology solutions.
          </p>

          <div className="about-details">
            <p>
              My interests span software development, machine learning
              and healthcare applications. Through academic projects
              and internship experience, I have explored full-stack
              development and data-driven approaches to problem solving.
            </p>
            <p>
              I am currently strengthening my programming and
              development skills while looking for opportunities
              to learn, contribute and work on real-world problems.
            </p>

            <div className="education-card">
              <span>EDUCATION</span>
              <h3>B.Tech – Computer Science and Medical Engineering (AIDA)</h3>
              <p>Sri Ramachandra Faculty of Engineering and Technology</p>
              <p>Expected Graduation: 2028</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section skills-section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">02 / SKILLS</p>
          <h2>Technologies I work with.</h2>
          <p className="section-subtitle">
            Technologies and tools I have used in coursework and projects.
          </p>
        </div>

        <div className="skills-grid">
          {Object.entries(skills).map(([category, items]) => (
            <div className="skill-card" key={category}>
              <h3>{category}</h3>
              <div className="skill-tags">
                {items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="section experience-section" id="experience">
        <div className="section-heading">
          <p className="eyebrow">03 / EXPERIENCE</p>
          <h2>Where I've contributed.</h2>
        </div>

        <div className="experience-card">
          <div className="experience-top">
            <div>
              <p className="eyebrow">SOFTWARE DEVELOPMENT INTERN</p>
              <h3>Velocity Global</h3>
            </div>
            <span className="experience-date">May 2026 – July 2026</span>
          </div>

          <p>
            Developed a full-stack student burnout monitoring dashboard
            designed to help students monitor health indicators and
            manage their academic workload.
          </p>

          <ul>
            <li>Developed frontend components for displaying student biometric metrics.</li>
            <li>Implemented backend services for managing student data.</li>
            <li>Integrated Claude-based AI assistance for contextual feedback using keyword-triggered responses.</li>
          </ul>

          <div className="skill-tags">
            {["React.js", "JavaScript", "Axios", "Recharts", "Node.js", "Express.js", "MongoDB"].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section projects-section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">04 / PROJECTS</p>
          <h2>Things I've worked on.</h2>
          <p className="section-subtitle">
            Selected academic and development projects.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>
              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <ul>
                {project.contributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="skill-tags">
                {project.technologies.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="section contact-section" id="contact">
        <p className="eyebrow">05 / CONTACT</p>
        <h2>Let's connect.</h2>
        <p>
          I'm interested in internship opportunities, collaborative
          projects and connecting with people working in technology.
        </p>

        <div className="contact-links">
          {/* Replace these placeholder details with your own */}
          <a href="mailto:psakilan007@gmail.com">Email ↗</a>
          <a
            href="https://www.linkedin.com/in/akilan-p-63b524322/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/psakilan007/"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Akilan P S</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
