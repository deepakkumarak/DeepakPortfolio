import useScrollAnimation from "../hooks/useScrollAnimation";
import "./Experience.css";
function ExperienceCard({ exp, index }) {
  const cardRef = useScrollAnimation();

  return (
    <div
      className={`experience-card ${exp.type} scroll-animate`}
      ref={cardRef}
      style={{ transitionDelay: `${index * 0.2}s` }}
    >
      <div className="experience-marker"></div>

      <div className="experience-content">
        <div className="experience-header">
          <div>
            <h3>{exp.role}</h3>
            <h4>{exp.company}</h4>
          </div>

          <span className="experience-duration">{exp.duration}</span>
        </div>

        <p className="experience-location">{exp.location}</p>

        {exp.client && (
          <p className="experience-client">Client: {exp.client}</p>
        )}

        <p className="experience-description">{exp.description}</p>

        <ul className="experience-list">
          {exp.responsibilities.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

        <div className="experience-technologies">
          {exp.technologies.map((tech, i) => (
            <span key={i}>{tech}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
function Experience() {
  const headingRef = useScrollAnimation();

  const experiences = [
    {
      type: "professional",
      company: "Oracle Cerner Healthcare",
      role: "Engineering Manager",
      duration: "December 2018 – January 2024",
      location: "Bengaluru, India",

      description:
        "Led engineering teams within Platform Engineering, with a strong focus on accessibility engineering and improving the accessibility of enterprise healthcare applications.",

      responsibilities: [
        "Led engineering teams within Platform Engineering, driving accessibility engineering initiatives across enterprise healthcare applications.",

        "Served as the Single Point of Contact (SPOC) for JAWS screen-reader integration, coordinating engineering activities, issue triage and technical discussions.",

        "Coordinated accessibility uplift efforts across 100+ applications, working with multiple engineering teams and stakeholders.",

        "Worked with Freedom Scientific on JAWS and ZoomText integration, product behaviour, issue investigation and user experience improvements.",

        "Coordinated cross-functional engineering efforts involving 40+ professionals across multiple technology teams.",

        "Managed feature lifecycle activities including requirements, feasibility assessment, architecture reviews, sprint planning, delivery tracking and production issue resolution.",

        "Supported engineering quality through technical reviews, mentoring, process improvement and collaboration across C#, .NET, SQL and other enterprise technologies.",
      ],

      technologies: [
        "C#",
        ".NET",
        "SQL",
        "JAWS",
        "ZoomText",
        "Accessibility Engineering",
      ],
    },

    {
      type: "professional",
      company: "Marlabs",
      role: "Technical Lead",
      duration: "August 2014 – November 2018",
      location: "Bengaluru, India",
      client: "Oracle Cerner Healthcare",

      description:
        "Led Agile engineering teams on a Visual Basic-to-C# modernization and migration programme for Oracle Cerner Healthcare, working as a Marlabs contractor from the client's premises.",

      responsibilities: [
        "Led engineering teams through legacy Visual Basic application modernization and migration into the C#/.NET technology stack.",

        "Provided technical direction through migration planning, task breakdown, implementation guidance, code reviews and development coordination.",

        "Worked with developers to analyse legacy code, understand dependencies and business rules, and maintain functional consistency during modernization.",

        "Supported integration, defect investigation and troubleshooting across migrated application components, including root-cause analysis of production issues and application crashes.",

        "Established coding standards and architectural guidelines, mentored developers and reviewed implementation quality.",

        "Built automation utilities to add .NET dependency projects and DLL references to solutions, reducing repetitive manual setup.",

        "Coordinated with onsite and offshore stakeholders to resolve technical dependencies and support timely delivery.",
      ],

      technologies: [
        "C#",
        ".NET",
        "Visual Basic",
        "SQL",
        "WinForms",
        "Legacy Modernization",
      ],
    },

    {
      type: "professional",
      company: "L&T Infotech",
      role: "Senior Software Engineer / Module Lead",
      duration: "October 2010 – July 2014",
      location: "Bengaluru, India",
      client: "Forevermark (De Beers Group)",

      description:
        "Led module-level development for enterprise applications, coordinating development activities and technical execution.",

      responsibilities: [
        "Led module-level development for enterprise applications for Forevermark (De Beers Group).",

        "Implemented enterprise application modules using .NET technologies, MVP architectural patterns and NHibernate.",

        "Managed task allocation, technical coordination, integration testing and defect resolution.",

        "Collaborated with onsite and offshore teams to clarify requirements, resolve issues and deliver quality releases.",
      ],

      technologies: [".NET", "C#", "MVP", "NHibernate", "SQL Server"],
    },

    {
      type: "transition",
      company: "Independent Projects & Professional Development",
      role: "Career Transition",
      duration: "February 2024 – Present",
      location: "Bengaluru, India",

      description:
        "Maintaining professional engagement with technology through independent projects, solution exploration, application development and continuous professional development following the transition from full-time corporate employment.",

      responsibilities: [
        "Designed and built workflow automation using n8n, integrating email retrieval, attachment processing, file storage and backup tracking.",

        "Developed a C# WinForms task-priority management application using object-oriented design, dependency injection, service and repository patterns, business rules and unit testing.",

        "Explored enterprise application and ERP requirements for manufacturing scenarios, including business-process analysis, functional requirements, solution architecture and database design.",

        "Continued hands-on development and learning across C#, ASP.NET Core, REST APIs, Entity Framework Core, Blazor, Angular, PostgreSQL and MongoDB.",

        "Explored AI-enabled application capabilities, including LLM integration, RAG pipelines, intelligent assistants and AI-assisted software development.",
      ],

      technologies: [
        "C#",
        ".NET",
        "ASP.NET Core",
        "React",
        "n8n",
        "Generative AI",
        "RAG",
        "SQL Server",
      ],
    },
  ];

  return (
    <section className="experience" id="experience">
      <div className="experience-container">
        <div className="section-heading scroll-animate" ref={headingRef}>
          <p>MY PROFESSIONAL JOURNEY</p>
          <h2>Experience</h2>
        </div>
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} exp={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
