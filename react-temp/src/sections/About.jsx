
import { imagePath } from "../data/assets";

function About() {
  const expertise = [
    {
      title: "Backend Development",
      image: "icon-dev.svg",
      description:
        "Developing backend applications and working with Java, Spring Boot, REST APIs, JDBC, and SQL. Interested in building reliable services, managing data, and designing efficient application workflows.",
    },
    {
      title: "Software Development",
      image: "icon-app.svg",
      description:
        "Building practical software solutions using Java, Python, JavaScript, and React. Experienced in application testing, debugging, database validation, and improving software quality.",
    },
    {
      title: "DevOps & Cloud",
      image: "Devops.png",
      description:
        "Exploring DevOps practices and cloud technologies using Docker, Jenkins, AWS, Terraform, and Git. Interested in CI/CD automation, deployment workflows, and reliable systems.",
    },
  ];

  return (
    <div className="section-content">
      <header className="section-header">
        <h2>About Me</h2>
        <span className="section-underline"></span>
      </header>

      <section className="about-text">
        <p>
          I am a <strong>Computer Science and Engineering graduate</strong>
          {" "}from Dayananda Sagar Academy of Technology and Management,
          with a CGPA of <strong>9.15</strong>.
        </p>

        <p>
          With professional experience across backend development,
          data operations, quality assurance, and web development,
          I have developed a versatile understanding of software
          engineering workflows.
        </p>

        <p>
          My technical experience includes Java, Python, SQL,
          Spring Boot, REST APIs, React, and software testing tools.
          I have worked on backend data validation, database testing,
          test automation, defect tracking, and enterprise application
          workflows.
        </p>

        <p>
          I am also interested in DevOps and cloud technologies,
          including Docker, Jenkins, AWS, and Terraform. I enjoy
          building practical applications and exploring areas such
          as machine learning, computer vision, and automation.
        </p>

        <p>
          Beyond professional work, I have participated in technical
          competitions and hackathons, and coordinated the CodeArena
          hackathon at my college.
        </p>

        <p>
          My goal is to contribute to impactful engineering projects
          and continue growing across{" "}
          <strong>
            Backend Development, Software Engineering, and DevOps.
          </strong>
        </p>
      </section>

      <section className="expertise-section">
        <h3 className="subsection-title">Areas of Expertise</h3>

        <div className="expertise-grid">
          {expertise.map((item) => (
            <article className="expertise-card" key={item.title}>
              <div className="expertise-icon">
                <img
                  src={imagePath(item.image)}
                  alt={`${item.title} icon`}
                />
              </div>

              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
