
const skillCategories = [
  {
    title: "Programming & Technologies",
    skills: [
      { name: "Java", level: 80 },
      { name: "Python", level: 70 },
      { name: "C", level: 50 },
      { name: "C++", level: 40 },
      { name: "JavaScript", level: 60 },
      { name: "HTML", level: 75 },
      { name: "CSS", level: 75 },
      { name: "React", level: 50 },
      { name: "Node.js", level: 65 },
      { name: "Express.js", level: 40 },
    ],
  },
  {
    title: "Backend, Database & API",
    skills: [
      { name: "Spring Boot", level: 80 },
      { name: "Spring Security", level: 80 },
      { name: "Hibernate / JPA", level: 65 },
      { name: "JDBC", level: 70 },
      { name: "REST APIs", level: 70 },
      { name: "Swagger / OpenAPI", level: 85 },
      { name: "Microservices", level: 75 },
      { name: "SQL", level: 75 },
      { name: "MySQL", level: 75 },
      { name: "MongoDB", level: 80 },
      { name: "Maven & Gradle", level: 70 },
    ],
  },
  {
    title: "DevOps & Cloud",
    skills: [
      { name: "Git & GitHub", level: 80 },
      { name: "Linux", level: 65 },
      { name: "Docker", level: 60 },
      { name: "CI/CD Pipelines", level: 70 },
      { name: "Jenkins", level: 45 },
      { name: "Terraform", level: 40 },
      { name: "Kubernetes", level: 30 },
      { name: "Cloud Platforms (AWS, Azure & GCP)", level: 33 },
    ],
  },
  {
    title: "AI, Testing & Quality Assurance",
    skills: [
      // AI & Machine Learning
      { name: "Machine Learning", level: 60 },
      { name: "Scikit-learn & Supervised Learning", level: 65 },
      { name: "OpenCV, TensorFlow & Keras", level: 65 },
      { name: "Pandas & NumPy", level: 70 },

      // Testing & Quality Assurance
      { name: "Jira, Xray & BrowserStack", level: 80 },
      { name: "Defect Tracking & Bug Reporting", level: 83 },
      { name: "SQL Validation", level: 60 },
      { name: "Test Automation & Katalon Studio", level: 75 },
      { name: "JUnit & Mockito", level: 68 },
      { name: "Postman", level: 80 },
      { name: "Testing Methodologies", level: 85 },
      { name: "API & Integration Testing", level: 50 },
      { name: "Test Case Design", level: 80 },
      { name: "Overall Testing Tools", level: 70 },
    ],
  },
];

function Skills() {
  return (
    <div className="section-content">
      <header className="section-header">
        <h2>My Skills</h2>
        <span className="section-underline"></span>
      </header>

      <p className="skills-intro">
        My technical skill set across programming, backend engineering,
        databases, DevOps, cloud technologies, artificial intelligence,
        and software quality assurance.
      </p>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <article
            className="skill-category-card"
            key={category.title}
          >
            <h3>{category.title}</h3>

            <div className="skill-list">
              {category.skills.map((skill) => (
                <div className="skill-item" key={skill.name}>
                  <div className="skill-info">
                    <span className="skill-name">
                      {skill.name}
                    </span>
                  </div>

                  <div
                    className="skill-progress-bg"
                    role="progressbar"
                    aria-label={`${skill.name} proficiency`}
                    aria-valuenow={skill.level}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  >
                    <div
                      className="skill-progress-fill"
                      style={{
                        width: `${skill.level}%`,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Skills;
