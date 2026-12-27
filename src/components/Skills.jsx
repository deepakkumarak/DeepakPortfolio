import useScrollAnimation from '../hooks/useScrollAnimation';
import './Skills.css';
function SkillCard({ category, index }) {

    const cardRef = useScrollAnimation();

    return (
        <div
            className="skill-card scroll-animate"
            ref={cardRef}
            style={{ transitionDelay: `${index * 0.15}s` }}
        >

            <div className="skill-card-header">
                <span className="skill-icon">
                    {category.icon}
                </span>

                <h3>{category.title}</h3>
            </div>

            <div className="skill-tags">
                {category.skills.map((skill, skillIndex) => (
                    <span className="skill-tag" key={skillIndex}>
                        {skill}
                    </span>
                ))}
            </div>

        </div>
    );
}
function Skills() {
const headingRef = useScrollAnimation();
    const skillCategories = [
        {
            title: "Programming & Frameworks",
            icon: "💻",
            skills: [
                "C#",
                ".NET Framework",
                ".NET Core",
                ".NET 6/7/8",
                "ASP.NET Core",
                "JavaScript"
            ]
        },
        {
            title: "Frontend Development",
            icon: "🎨",
            skills: [
                "React.js",
                "Angular",
                "Blazor",
                "HTML5",
                "CSS3",
                "Responsive Design"
            ]
        },
        {
            title: "Backend & Architecture",
            icon: "⚙️",
            skills: [
                "REST APIs",
                "Microservices",
                "Entity Framework Core",
                "Dependency Injection",
                "SOLID Principles",
                "Design Patterns"
            ]
        },
        {
            title: "Database Technologies",
            icon: "🗄️",
            skills: [
                "SQL Server",
                "Azure Cosmos DB",
                "NoSQL",
                "Database Design",
                "Query Optimization"
            ]
        },
        {
            title: "Cloud & DevOps",
            icon: "☁️",
            skills: [
                "Microsoft Azure",
                "AWS",
                "Docker",
                "Kubernetes",
                "Git",
                "CI/CD"
            ]
        },
        {
            title: "AI & Automation",
            icon: "🤖",
            skills: [
                "Generative AI",
                "Agentic AI",
                "RAG Pipelines",
                "Vector Databases",
                "n8n Automation",
                "AI-assisted Development"
            ]
        }
    ];

    return (
        <section className="skills" id="skills">

            <div className="skills-container">

                <div className="section-heading">
                    <p>MY TECHNICAL EXPERTISE</p>
                    <h2>Skills & Technologies</h2>
                </div>

                <div className="skills-grid">

                    {skillCategories.map((category, index) => (
    <SkillCard
        key={index}
        category={category}
        index={index}
    />
))}

                </div>

            </div>

        </section>
    );
}

export default Skills;