
const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Java", level: 80, proficiency: "Expert" },
      { name: "Python", level: 70, proficiency: "Intermediate" },
      { name: "SQL", level: 75, proficiency: "Intermediate" },
      { name: "C", level: 50, proficiency: "Intermediate" },
      { name: "C++", level: 40, proficiency: "Beginner" },
      { name: "JavaScript", level: 60, proficiency: "Intermediate" },
    ],
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Spring Boot", level: 80, proficiency: "Expert" },
      { name: "Swagger / OpenAPI", level: 85, proficiency: "Expert" },
      { name: "REST APIs", level: 70, proficiency: "Intermediate" },
      { name: "JDBC", level: 70, proficiency: "Intermediate" },
      { name: "SQL", level: 75, proficiency: "Intermediate" },
      { name: "Hibernate / JPA", level: 65, proficiency: "Intermediate" },
      { name: "Spring Security", level: 80, proficiency: "Intermediate" },
      { name: "Spring MVC", level: 75, proficiency: "Intermediate" },
      { name: "Microservices", level: 75, proficiency: "Intermediate" },
      { name: "Maven", level: 80, proficiency: "Intermediate" },
      { name: "Gradle", level: 60, proficiency: "Intermediate" },
      { name: "MySQL", level: 75, proficiency: "Intermediate" },
      { name: "MongoDB", level: 80, proficiency: "Intermediate" },
      { name: "Node.js", level: 65, proficiency: "Intermediate" },
      { name: "Express.js", level: 40, proficiency: "Intermediate" },
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML", level: 75, proficiency: "Intermediate" },
      { name: "CSS", level: 75, proficiency: "Intermediate" },
      { name: "JavaScript", level: 60, proficiency: "Intermediate" },
      { name: "React", level: 50, proficiency: "Beginner" },
    ],
  },
  {
    title: "DevOps & Cloud",
    skills: [
      { name: "Git & GitHub", level: 80, proficiency: "Expert" },
      { name: "GitHub Actions", level: 95, proficiency: "Expert" },
      { name: "Docker", level: 60, proficiency: "Intermediate" },
      { name: "CI/CD Pipelines", level: 70, proficiency: "Intermediate" },
      { name: "Linux", level: 65, proficiency: "Intermediate" },
      { name: "Jenkins", level: 45, proficiency: "Beginner" },
      { name: "AWS", level: 40, proficiency: "Beginner" },
      { name: "Terraform", level: 40, proficiency: "Beginner" },
      { name: "Kubernetes", level: 30, proficiency: "Beginner" },
      { name: "Google Cloud Platform (GCP)", level: 30, proficiency: "Beginner" },
      { name: "Microsoft Azure", level: 30, proficiency: "Beginner" },
    ],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "Machine Learning", level: 60, proficiency: "Intermediate" },
      { name: "Scikit-learn", level: 50, proficiency: "Intermediate" },
      { name: "OpenCV", level: 75, proficiency: "Intermediate" },
      { name: "TensorFlow", level: 60, proficiency: "Intermediate" },
      { name: "Pandas", level: 70, proficiency: "Intermediate" },
      { name: "NumPy", level: 70, proficiency: "Intermediate" },
      { name: "Supervised Learning", level: 80, proficiency: "Intermediate" },
      { name: "Keras", level: 60, proficiency: "Intermediate" },
    ],
  },
  {
    title: "Testing & Tools",
    skills: [
      { name: "Katalon Studio", level: 90, proficiency: "Expert" },
      { name: "Jira & Xray", level: 85, proficiency: "Expert" },
      { name: "Postman", level: 80, proficiency: "Expert" },
      { name: "Testing Methodologies", level: 85, proficiency: "Expert" },
      { name: "Defect Tracking", level: 80, proficiency: "Expert" },
      { name: "Bug Reporting", level: 85, proficiency: "Expert" },
      { name: "BrowserStack", level: 75, proficiency: "Intermediate" },
      { name: "Overall Testing Tools", level: 70, proficiency: "Intermediate" },
      { name: "SQL Validation", level: 60, proficiency: "Intermediate" },
      { name: "Test Automation", level: 60, proficiency: "Intermediate" },
      { name: "JUnit", level: 75, proficiency: "Intermediate" },
      { name: "Mockito", level: 60, proficiency: "Intermediate" },
      { name: "API & Integration Testing", level: 50, proficiency: "Intermediate" },
      { name: "Test Case Design", level: 80, proficiency: "Intermediate" },
    ],
  },
];

const proficiencyOrder = ["Expert", "Intermediate", "Beginner"];

function Skills() {
  return (
    <div className="section-content">
      <header className="section-header">
        <h2>My Skills</h2>
        <span className="section-underline"></span>
      </header>

      <p className="skills-intro">
        My technical skill set across software development,
        backend engineering, DevOps, cloud technologies,
        artificial intelligence, and quality assurance.
      </p>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <article
            className="skill-category-card"
            key={category.title}
          >
            <h3>{category.title}</h3>

            <div className="skill-groups">
              {proficiencyOrder.map((proficiency) => {
                const skills = category.skills.filter(
                  (skill) => skill.proficiency === proficiency
                );

                if (skills.length === 0) return null;

                return (
                  <section
                    className="skill-proficiency-group"
                    key={proficiency}
                  >
                    <div className="skill-group-heading">
                      <span
                        className={`skill-level skill-${proficiency.toLowerCase()}`}
                      >
                        {proficiency}
                      </span>
                      <span className="skill-group-count">
                        {skills.length} skills
                      </span>
                    </div>

                    <div className="skill-list">
                      {skills.map((skill) => (
                        <div className="skill-item" key={skill.name}>
                          <div className="skill-info">
                            <span className="skill-name">
                              {skill.name}
                            </span>

                            <span className="skill-percentage">
                              {skill.level}%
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
                              className={`skill-progress-fill skill-fill-${proficiency.toLowerCase()}`}
                              style={{
                                width: `${skill.level}%`,
                              }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Skills;
