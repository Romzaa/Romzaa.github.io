import "./index.css";

function App() {
  const projects = [
    {
      number: "01",
      title: "Full-Stack E-Commerce Platform",
      login: <p className="login">ahmad@mail.com  ||  P@ssw0rd </p>,
      description:
        "Production-deployed e-commerce platform built with React.js and ASP.NET Core Web API. Includes authentication and authorization, product management, cart and checkout workflows, Stripe payments and webhooks, Redis, search, filtering, pagination, and an admin dashboard.",
      tech: [
        "React.js",
        "ASP.NET Core",
        "C#",
        "SQL Server",
        "EF Core",
        "Redis",
        "JWT",
        "Stripe",
      ],
      live: "https://react-ecommerce-romza.runasp.net/",
      github: "https://github.com/Romzaa",
    },
    {
      number: "02",
      title: "Gym Management System",
      login: <p className="login">omar@mail.com  ||  P@ssw0rd </p>,
      description:
        "Full-stack gym management application built with ASP.NET Core MVC, C#, Entity Framework Core, and SQL Server, featuring database-driven gym management and CRUD workflows.",
      tech: [
        "C#",
        "ASP.NET Core MVC",
        "EF Core",
        "SQL Server",
        "Razor",
      ],
      live: "http://asp-gym.runasp.net/",
      github: "https://github.com/Romzaa",
    },
  ];

  const skills = [
    "C#",
    "ASP.NET Core",
    "ASP.NET Core Web API",
    "ASP.NET Core MVC",
    "React.js",
    "JavaScript",
    "SQL Server",
    "Entity Framework Core",
    "LINQ",
    "REST APIs",
    "JWT Authentication",
    "Redis",
    "Stripe",
    "Git & GitHub",
    "Swagger / OpenAPI",
    "Bootstrap",
    "Tailwind CSS",
    "Sass",
  ];

  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="#home" className="logo">
            AA<span>.</span>
          </a>

          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>

          <a
            href="/Ahmad_Alromaissy_Software_Engineer_CV.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View CV ↗
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="eyebrow">Software Enginner | FULL-STACK DEVELOPER</p>

          <h1>
            Building practical
            <br />
            <span>web applications.</span>
          </h1>

          <p className="hero-text">
            I'm Ahmad Alromaissy, a Software Engineer | Full-Stack Developer focused on building
            modern applications with C#, ASP.NET Core, React.js and SQL Server.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Projects ↓
            </a>

            <a
              href="/Ahmad_Alromaissy_Software_Engineer_CV.pdf"
              download
              className="btn btn-secondary"
            >
              Download CV
            </a>
          </div>

          <div className="hero-stack">
            <span>C#</span>
            <span>ASP.NET Core</span>
            <span>React.js</span>
            <span>SQL Server</span>
          </div>
        </div>

        <div className="hero-decoration">
          <div className="code-card">
            <div className="code-top">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <pre>
              {`const developer = {
  name: "Ahmad",
  role: "Full-Stack Developer",
  backend: "ASP.NET Core",
  frontend: "React.js",
  database: "SQL Server",
  passion: "Building & solving"
};`}
            </pre>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section about">
        <div className="section-heading">
          <p className="eyebrow">ABOUT ME</p>
          <h2>From technical systems to software.</h2>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <p>
              I’m a Full-Stack Developer with hands-on experience building and
              deploying web applications using C#, ASP.NET Core, React.js,
              SQL Server, Entity Framework Core, Redis, JWT authentication and
              Stripe.
            </p>

            <p>
              Before moving into software development, I spent more than 10
              years working in automotive diagnostics, ECU programming,
              technical troubleshooting and workshop operations.
            </p>

            <p>
              That background shaped the way I approach software: understand
              the system, identify the problem, and build a practical solution.
            </p>
          </div>

          <div className="about-card">
            <div className="stat">
              <strong>2+</strong>
              <span>Full-Stack Projects</span>
            </div>

            <div className="stat">
              <strong>10+</strong>
              <span>Years Technical Experience</span>
            </div>

            <div className="stat">
              <strong>ASP.NET</strong>
              <span>Backend Focus</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section projects">
        <div className="section-heading">
          <p className="eyebrow">SELECTED WORK</p>
          <h2>Projects</h2>
          <p>
            Real applications built during my transition into professional
            software development.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>

              <div className="project-content">
                <h3>{project.title}</h3>
                <h4 className="text-warning">{project.login}</h4>
                <p>{project.description}</p>

                <div className="tech-list">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="project-live"
                  >
                    Live Demo ↗
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section skills">
        <div className="section-heading">
          <p className="eyebrow">TECHNOLOGY</p>
          <h2>Technical Skills</h2>
        </div>

        <div className="skills-list">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <div className="contact-inner">
          <p className="eyebrow">GET IN TOUCH</p>

          <h2>Let's build something.</h2>

          <p>
            I'm currently looking for opportunities to start my professional
            career as a Full-Stack Developer.
          </p>

          <a href="mailto:elromaissy@gmail.com" className="email">
            elromaissy@gmail.com ↗
          </a>

          <div className="social-links">
            <a
              href="https://github.com/Romzaa"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://linkedin.com/in/ahmed-elromaissy-455408228"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      <footer>
        <p>© {new Date().getFullYear()} Ahmad Alromaissy</p>
        <p>Built with React.js</p>
      </footer>
    </div>
  );
}

export default App;