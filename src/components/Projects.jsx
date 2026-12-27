import useScrollAnimation from '../hooks/useScrollAnimation';
import './Projects.css';
function ProjectCard({ project, index }) {

    const cardRef = useScrollAnimation();

    return (
        <div
            className="project-card scroll-animate"
            ref={cardRef}
            style={{ transitionDelay: `${index * 0.2}s` }}
        >

            <div className="project-card-header">

                <span className="project-category">
                    {project.category}
                </span>

                <span className={`project-status ${
                    project.status === "Completed"
                        ? "completed"
                        : "exploration"
                }`}>
                    {project.status}
                </span>

            </div>

            <h3>{project.title}</h3>

            <p className="project-description">
                {project.description}
            </p>

            <div className="project-features">

                <h4>Key Highlights</h4>

                <ul>
                    {projects.map((project, index) => (
    <ProjectCard
        key={index}
        project={project}
        index={index}
    />
))}
                </ul>

            </div>

            <div className="project-technologies">

                {project.technologies.map((tech, i) => (
                    <span key={i}>{tech}</span>
                ))}

            </div>

            <div className="project-links">

                {project.github && (
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                    >
                        GitHub →
                    </a>
                )}

                {project.demo && (
                    <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                    >
                        Live Demo →
                    </a>
                )}

            </div>

        </div>
    );
}
function Projects() {
    const headingRef = useScrollAnimation();

    const projects = [
        {
            title: "Gmail Attachment Automation",

            category: "Workflow Automation",

            status: "Completed",

            description:
                "Designed and implemented an automated email attachment backup workflow using n8n. The solution retrieves email attachments, stores files locally through Docker volume mapping and maintains backup tracking.",

            features: [
                "Automated email retrieval and attachment processing",
                "File storage using Docker volume mapping",
                "Attachment backup tracking using n8n Data Tables",
                "CSV reporting and duplicate tracking"
            ],

            technologies: [
                "n8n",
                "Docker",
                "Gmail",
                "OneDrive",
                "JSON"
            ],

            github: "https://github.com/deepakkumarak/gmail-attachment-automation-n8n",

            demo: ""
        },

        {
            title: "SmartTaskPriorityManager",

            category: "Desktop Application Development",

            status: "Completed",

            description:
                "Developed a C# Windows Forms application that evaluates tasks based on business impact, urgency and deadline proximity to calculate priority scores and categorise tasks.",

            features: [
                "Dynamic task priority calculation",
                "Business impact and urgency-based scoring",
                "Deadline proximity evaluation",
                "Visual task status indicators",
                "Dependency Injection and Repository Pattern",
                "Unit testing using xUnit and Moq"
            ],

            technologies: [
                "C#",
                ".NET",
                "WinForms",
                "Dependency Injection",
                "xUnit",
                "Moq"
            ],

            github: "",

            demo: ""
        },

        {
            title: "Manufacturing ERP Solution Exploration",

            category: "Business Analysis & Solution Architecture",

            status: "Exploration",

            description:
                "Explored enterprise application and ERP requirements for manufacturing scenarios, focusing on business processes, functional requirements, application architecture and database design.",

            features: [
                "Manufacturing business-process analysis",
                "Functional requirements exploration",
                "Application architecture design",
                "Database design considerations",
                "Technology evaluation and modernization approaches"
            ],

            technologies: [
                "C#",
                ".NET",
                "React",
                "SQL",
                "Solution Architecture"
            ],

            github: "",

            demo: ""
        }
    ];

    return (
        <section className="projects" id="projects">

            <div className="projects-container">

               <div className="section-heading scroll-animate" ref={headingRef}>

                    <p>MY WORK & IMPLEMENTATIONS</p>

                    <h2>Featured Projects</h2>

                    <span className="projects-subtitle">
                        Exploring ideas, building solutions and
                        applying technology to solve real-world problems.
                    </span>

                </div>

                <div className="projects-grid">

                    {projects.map((project, index) => (

                        <div className="project-card" key={index}>

                            <div className="project-card-header">

                                <span className="project-category">
                                    {project.category}
                                </span>

                                <span className={`project-status ${
                                    project.status === "Completed"
                                        ? "completed"
                                        : "exploration"
                                }`}>
                                    {project.status}
                                </span>

                            </div>

                            <h3>{project.title}</h3>

                            <p className="project-description">
                                {project.description}
                            </p>

                            <div className="project-features">

                                <h4>Key Highlights</h4>

                                <ul>
                                    {project.features.map((feature, i) => (
                                        <li key={i}>{feature}</li>
                                    ))}
                                </ul>

                            </div>

                            <div className="project-technologies">

                                {project.technologies.map((tech, i) => (
                                    <span key={i}>{tech}</span>
                                ))}

                            </div>

                            <div className="project-links">

                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        GitHub →
                                    </a>
                                )}

                                {project.demo && (
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Live Demo →
                                    </a>
                                )}

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default Projects;