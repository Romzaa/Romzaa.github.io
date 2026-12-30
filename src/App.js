
import "./index.css";

function App() {
  const projects = [
    {
      number: "01",
      category: "FULL-STACK DEVELOPMENT",
      title: "E-Commerce Platform",
      subtitle: "A complete shopping experience",
      description:
        "A production-deployed e-commerce platform built with React.js and ASP.NET Core Web API. Features JWT authentication, role-based authorization, product management, shopping cart, Stripe Checkout and webhooks, Redis caching, search, filtering, pagination, and an admin dashboard.",
      images: [
        "/images/E-Commerce1.png",
        "/images/E-Commerce.png",
      ],
      tech: [
        "React.js",
        "ASP.NET Core Web API",
        "C#",
        "SQL Server",
        "EF Core",
        "Redis",
        "JWT / RBAC",
        "Stripe",
      ],
      login: {
        email: "ahmad@mail.com",
        password: "P@ssw0rd",
      },
      live: "https://react-ecommerce-romza.runasp.net/",
      github: "https://github.com/Romzaa",
      icon: "🛒",
    },
    {
      number: "02",
      category: "BACKEND DEVELOPMENT",
      title: "Gym Management System",
      subtitle: "Relational management application",
      description:
        "A gym management application built with ASP.NET Core MVC, C#, Entity Framework Core, and SQL Server. Supports member profiles, subscription management, renewals, attendance workflows, and database-driven operations.",
      images: [
        "/images/Gym-System1.png",
        "/images/Gym-System.png",
      ],
      tech: [
        "C#",
        "ASP.NET Core MVC",
        "Entity Framework Core",
        "SQL Server",
        "Razor",
      ],
      login: {
        email: "omar@mail.com",
        password: "P@ssw0rd",
      },
      live: "http://asp-gym.runasp.net/",
      github: "https://github.com/Romzaa",
      icon: "🏋️",
    },
  ];

  const skillGroups = [
    {
      title: "Backend & Architecture",
      description: "Building application logic and APIs",
      skills: [
        "C#",
        "ASP.NET Core",
        "ASP.NET Core Web API",
        "ASP.NET Core MVC",
        "RESTful APIs",
        "Entity Framework Core",
        "LINQ",
        "Dependency Injection",
        "Repository Pattern",
        "Middleware",
      ],
    },
    {
      title: "Frontend Development",
      description: "Building responsive user interfaces",
      skills: [
        "JavaScript ES6+",
        "React.js",
        "HTML5",
        "CSS3",
        "Bootstrap",
        "Tailwind CSS",
        "Material UI",
        "Sass",
        "Axios",
      ],
    },
    {
      title: "Databases & Integration",
      description: "Data modelling, storage, and services",
      skills: [
        "Microsoft SQL Server",
        "Relational Database Design",
        "ERD",
        "Redis",
        "Stripe API",
        "Payment Webhooks",
      ],
    },
    {
      title: "Engineering & Tools",
      description: "Development workflow and application quality",
      skills: [
        "OOP",
        "SOLID Principles",
        "JWT Authentication",
        "Role-Based Authorization",
        "Swagger / OpenAPI",
        "Postman",
        "Git",
        "GitHub",
        "SDLC",
        "STLC",
        "UML",
        "Agile / Scrum",
      ],
    },
  ];

  const education = [
    {
      period: "2026 — Present",
      title: "Postgraduate Diploma in Software Engineering",
      institution:
        "Cairo University — Faculty of Graduate Studies for Statistical Research",
      detail:
        "Software engineering principles, databases, SDLC, STLC, UML, testing, UI/UX, and programming foundations.",
      current: true,
    },
    {
      period: "2025 — 2026",
      title: "Back-End Web Development Track",
      institution: "Route Academy",
      detail:
        "C#, ASP.NET Core, Web API, MVC, SQL Server, Entity Framework Core, Redis, JWT, and Stripe integration.",
    },
    {
      period: "2025 — 2026",
      title: "Front-End Web Development Track",
      institution: "M-TEC",
      detail:
        "HTML, CSS, JavaScript, React.js, responsive design, Bootstrap, Tailwind CSS, MUI, and Sass.",
    },
    {
      period: "2023 — 2024",
      title: "Automotive Diagnostics & ECU Maintenance Diplomas",
      institution: "Engineers Gate & Egyptian Academy",
      detail:
        "Automotive electronic systems, diagnostics, ECU programming, and technical troubleshooting.",
    },
    {
      period: "2021",
      title: "Strategic Human Resources Management",
      institution: "The American University in Cairo",
      detail: "HR Foundation and Career Certificates.",
    },
    {
      period: "2016 — 2020",
      title: "Bachelor of Laws — English Section",
      institution: "Tanta University",
      detail: "Faculty of Law.",
    },
  ];

  return (
    <div className="portfolio">
      {/* NAVIGATION */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="#home" className="logo">
            ROMZA<span>.</span>
          </a>

          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </div>

          <a
            href="/Ahmad_Alromaissy_Software_Engineer_CV.pdf"
            target="_blank"
            rel="noreferrer"
            className="nav-cv"
          >
            View CV <span>↗</span>
          </a>
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section id="home" className="hero">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot"></span>
              OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES
            </div>

            <p className="eyebrow">
              SOFTWARE ENGINEER · .NET & REACT
            </p>

            <h1>
              Engineering
              <br />
              <span>ideas into</span>
              <br />
              applications.
            </h1>

            <p className="hero-text">
              I'm Ahmad Alromaissy, a Software Engineer focused on
              building reliable web applications and backend systems
              using C#, ASP.NET Core, React.js, and SQL Server.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                Explore My Work <span>↗</span>
              </a>

              <a
                href="/Ahmad_Alromaissy_Software_Engineer_CV.pdf"
                download
                className="btn btn-secondary"
              >
                Download CV <span>↓</span>
              </a>
            </div>

            <div className="hero-stack">
              <span>C#</span>
              <span>ASP.NET Core</span>
              <span>React.js</span>
              <span>SQL Server</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>

            <div className="code-window">
              <div className="code-window-header">
                <div className="window-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <span>developer.cs</span>
                <span className="window-status">● LIVE</span>
              </div>

              <div className="code-body">
                <div>
                  <span className="code-muted">01</span>{" "}
                  <span className="code-purple">public class</span>{" "}
                  <span className="code-blue">Developer</span>
                </div>
                <div>
                  <span className="code-muted">02</span> {"{"}
                </div>
                <div>
                  <span className="code-muted">03</span> &nbsp;&nbsp;
                  <span className="code-purple">public string</span>{" "}
                  Name = <span className="code-green">"Ahmad"</span>;
                </div>
                <div>
                  <span className="code-muted">04</span> &nbsp;&nbsp;
                  <span className="code-purple">public string</span>{" "}
                  Role =
                </div>
                <div>
                  <span className="code-muted">05</span> &nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="code-green">
                    "Software Engineer"
                  </span>;
                </div>
                <div>
                  <span className="code-muted">06</span> &nbsp;&nbsp;
                  <span className="code-purple">public string</span>{" "}
                  Backend =
                </div>
                <div>
                  <span className="code-muted">07</span> &nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="code-green">"ASP.NET Core"</span>;
                </div>
                <div>
                  <span className="code-muted">08</span> &nbsp;&nbsp;
                  <span className="code-purple">public string</span>{" "}
                  Frontend =
                </div>
                <div>
                  <span className="code-muted">09</span> &nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="code-green">"React.js"</span>;
                </div>
                <div>
                  <span className="code-muted">10</span> {"}"}
                </div>
              </div>

              <div className="code-window-footer">
                <span>⌘ Problem solving</span>
                <span>⚡ Building solutions</span>
              </div>
            </div>

            <div className="floating-tag tag-backend">
              <span className="tag-icon">⌘</span>
              <div>
                <strong>Backend</strong>
                <small>ASP.NET Core</small>
              </div>
            </div>

            <div className="floating-tag tag-frontend">
              <span className="tag-icon">◈</span>
              <div>
                <strong>Frontend</strong>
                <small>React.js</small>
              </div>
            </div>
          </div>

          <a href="#about" className="scroll-indicator">
            <span></span>
            SCROLL TO EXPLORE
          </a>
        </section>

        {/* ABOUT */}
        <section id="about" className="section about">
          <div className="section-heading">
            <p className="eyebrow">01 / ABOUT ME</p>
            <h2>
              More than code.
              <br />
              <span>A problem-solving mindset.</span>
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm a Software Engineer specializing in C#, ASP.NET
                Core, SQL Server, and React.js. I enjoy designing and
                developing practical web applications, from relational
                data models and backend APIs to responsive user
                interfaces.
              </p>

              <p>
                My software development work includes authentication
                and authorization, RESTful APIs, Entity Framework Core,
                Redis caching, and payment integrations.
              </p>

              <p>
                Before focusing on software engineering, I built more
                than 10 years of experience across the automotive
                industry and business operations. That background
                strengthened my analytical thinking, technical
                troubleshooting, and ability to understand complex
                systems.
              </p>
            </div>

            <div className="about-stats">
              <div className="stat-card">
                <span className="stat-number">02+</span>
                <span className="stat-label">
                  Deployed software projects
                </span>
              </div>

              <div className="stat-card">
                <span className="stat-number">.NET</span>
                <span className="stat-label">
                  Primary backend ecosystem
                </span>
              </div>

              <div className="stat-card stat-card-wide">
                <span className="stat-number">10+</span>
                <span className="stat-label">
                  Years across automotive and business operations
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section projects">
          <div className="section-heading section-heading-row">
            <div>
              <p className="eyebrow">02 / SELECTED WORK</p>
              <h2>
                Projects that
                <br />
                <span>demonstrate the work.</span>
              </h2>
            </div>

            <p className="section-intro">
              A selection of deployed applications demonstrating
              backend development, database integration, and
              full-stack engineering.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className="project-card"
                key={project.number}
              >
                <div className="project-top">
                  <span className="project-number">
                    {project.number}
                  </span>

                  <span className="project-category">
                    {project.category}
                  </span>

                  <span className="project-icon">
                    {project.icon}
                  </span>
                </div>

                {/* PROJECT SCREENSHOTS */}
                <div className="project-gallery">
                  {project.images.map((image, index) => (
                    <div className="project-image" key={image}>
                      <img
                        src={image}
                        alt={`${project.title} screenshot ${index + 1}`}
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>

                <div className="project-content">
                  <p className="project-subtitle">
                    {project.subtitle}
                  </p>

                  <h3>{project.title}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="tech-list">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  {/* DEMO CREDENTIALS */}
                  <div className="demo-login">
                    <div className="demo-heading">
                      <div>
                        <span className="demo-indicator"></span>
                        <strong>Live Demo Access</strong>
                      </div>

                      <span className="demo-label">
                        TEST ACCOUNT
                      </span>
                    </div>

                    <div className="credential-row">
                      <span className="credential-label">
                        EMAIL
                      </span>

                      <code>{project.login.email}</code>
                    </div>

                    <div className="credential-row">
                      <span className="credential-label">
                        PASSWORD
                      </span>

                      <code>{project.login.password}</code>
                    </div>
                  </div>

                  <div className="project-links">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="project-live"
                    >
                      Open Live Demo <span>↗</span>
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-github"
                    >
                      GitHub Profile <span>↗</span>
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
            <p className="eyebrow">03 / TECHNICAL EXPERTISE</p>
            <h2>
              Tools I use to
              <br />
              <span>build software.</span>
            </h2>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-top">
                  <span className="skill-index">
                    0{index + 1}
                  </span>

                  <span className="skill-symbol">
                    {["⌘", "◈", "▤", "⚙"][index]}
                  </span>
                </div>

                <h3>{group.title}</h3>
                <p>{group.description}</p>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="section education">
          <div className="section-heading">
            <p className="eyebrow">04 / EDUCATION & DEVELOPMENT</p>
            <h2>
              Always learning.
              <br />
              <span>Always improving.</span>
            </h2>
          </div>

          <div className="education-list">
            {education.map((item, index) => (
              <article
                className="education-item"
                key={item.title}
              >
                <div className="education-period">
                  {item.period}
                </div>

                <div className="education-marker">
                  <span
                    className={
                      item.current ? "marker-current" : ""
                    }
                  ></span>

                  {index !== education.length - 1 && (
                    <div className="education-line"></div>
                  )}
                </div>

                <div className="education-content">
                  <div className="education-title-row">
                    <h3>{item.title}</h3>

                    {item.current && (
                      <span className="current-label">
                        IN PROGRESS
                      </span>
                    )}
                  </div>

                  <p className="education-institution">
                    {item.institution}
                  </p>

                  <p className="education-detail">
                    {item.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact">
          <div className="contact-inner">
            <p className="eyebrow">05 / LET'S CONNECT</p>

            <h2>
              Have a project
              <br />
              <span>or opportunity in mind?</span>
            </h2>

            <p className="contact-text">
              I'm open to Software Engineer, .NET Developer, and
              Full-Stack Developer opportunities where I can
              contribute, learn, and build meaningful software.
            </p>

            <a
              href="mailto:elromaissy@gmail.com"
              className="contact-email"
            >
              elromaissy@gmail.com <span>↗</span>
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
                href="https://linkedin.com/in/ahmad-alromaissy-455408228"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <a href="#home" className="footer-logo">
          ROMZA<span>.</span>
        </a>

        <p>Designed & built by Ahmad Alromaissy</p>

        <p>
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
