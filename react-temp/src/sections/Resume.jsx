
const education = [
  {
    title: "B.E. Computer Science and Engineering",
    place: "Dayananda Sagar Academy of Technology and Management",
    period: "2021 – 2025",
    details: ["Bangalore", "CGPA: 9.15"],
  },
  {
    title: "PU Science",
    place: "Sarvajna PU College of Science",
    period: "2019 – 2021",
    details: ["Kalaburagi", "Percentage: 91.16%"],
  },
  {
    title: "SSLC",
    place: "Adarsha Vidyalaya RMSA Channur",
    period: "2014 – 2019",
    details: ["Channur, Jewargi", "Percentage: 91.68%"],
  },
];

const experience = [
  {
    title: "Apprenticeship – Backend Engineer",
    company: "OSB",
    period: "Apr 2026 – Present",
    points: [
      {
        heading: "Backend Development & Data Processing",
        description:
          "Working on backend engineering concepts, focusing on application logic, data handling, and system workflows. Gaining hands-on experience in developing reliable backend solutions and understanding enterprise-level application architecture.",
      },
      {
        heading: "Database & System Operations",
        description:
          "Working with data processing workflows, validation activities, and operational improvements to maintain data accuracy and system reliability.",
      },
      {
        heading: "Engineering Practices",
        description:
          "Collaborating with teams to understand business requirements, debug issues, and improve application performance through structured development practices.",
      },
    ],
  },
  {
    title: "Associate – Data Operations",
    company: "Conslio India",
    period: "Jul 2025 – Nov 2025",
    points: [
      {
        heading: "Data Operations & Quality Management",
        description:
          "Managed data processing workflows with focus on accuracy, consistency, and operational efficiency. Performed data validation activities to maintain data integrity across business processes.",
      },
      {
        heading: "eDiscovery & Data Management",
        description:
          "Gained hands-on experience with the Relativity eDiscovery platform for managing legal data workflows, document review processes, and information organization.",
      },
      {
        heading: "Process Improvement",
        description:
          "Supported operational teams by identifying workflow improvements and ensuring reliable execution of business-critical tasks.",
      },
    ],
  },
  {
    title: "Intern – QA Common Dev",
    company: "Altair India",
    period: "Jan 2025 – Jul 2025",
    points: [
      {
        heading: "Feature Testing & Quality Assurance",
        description:
          "Performed end-to-end functional testing, feature testing, exploratory testing, and regression testing for enterprise software workflows. Validated application features including workflows, UI behavior, configurations, integrations, and error-handling scenarios.",
      },
      {
        heading: "Test Management & Defect Tracking",
        description:
          "Managed test execution and defect lifecycle using Jira and Xray Test Management. Identified and reported 60+ defects, including 2 Blockers, 8 Critical, and 36 High-priority issues. Created detailed defect reports with reproduction steps, expected versus actual results, severity, and validation evidence.",
      },
      {
        heading: "Automation & Database Validation",
        description:
          "Contributed to test automation using Katalon Studio by creating and executing automated regression scenarios. Performed SQL validation to verify backend data accuracy, consistency, and application behavior.",
      },
      {
        heading: "Release & Deployment Testing",
        description:
          "Supported major software releases through pre-release testing, regression validation, feature verification, and post-deployment sanity testing to ensure quality delivery.",
      },
    ],
  },
  {
    title: "Intern – Web Developer",
    company: "DevMinds",
    period: "Oct 2023 – Nov 2023",
    points: [
      {
        heading: "Frontend Development",
        description:
          "Completed a hands-on internship focused on MERN Stack Development, building responsive user interfaces and understanding modern web application workflows.",
      },
      {
        heading: "Web Technologies",
        description:
          "Worked with HTML, CSS, and frontend concepts to improve UI structure, styling, and user experience.",
      },
      {
        heading: "Development Practices",
        description:
          "Contributed to live project enhancements, debugging activities, and improving application look and functionality through practical development experience.",
      },
    ],
  },
];

const competitiveExams = [
  {
    title: "KCET",
    fullName: "Karnataka Common Entrance Test",
    year: "2021",
    rankLabel: "Karnataka State Rank",
    rank: "8,120",
  },
  {
    title: "JEE Advanced",
    fullName: "Joint Entrance Examination – Advanced",
    year: "2021",
    rankLabel: "All India Rank",
    rank: "8,675",
  },
  {
    title: "JEE Main",
    fullName: "Joint Entrance Examination – Main",
    year: "2021",
    rankLabel: "All India Rank",
    rank: "55,254",
  },
];

const certifications = [
  {
    name: "Python",
    provider: "IBM",
  },
  {
    name: "Java for Beginners",
    provider: "Infosys Springboard",
  },
  {
    name: "Programming Using C++",
    provider: "Infosys Springboard",
  },
  {
    name: "DBMS Course – Master the Fundamentals and Advanced Concepts",
    provider: "Scaler",
  },
  {
    name: "Computer Networks",
    provider: "Cisco",
  },
];

const achievements = [
  "Coordinator of CodeArena, a hackathon event held at college.",
  "Active participant in Algosphere events, including Tic-Tac-Toe and Capture the Flag competitions.",
  "Participated in CyberQuest, an AIML Department Hackathon, gaining exposure to collaborative problem-solving and innovation.",
  "Runner-up of Visual Vortex.",
];

function Resume() {
  return (
    <div className="section-content">
      <header className="section-header">
        <h2>My Resume</h2>
        <span className="section-underline"></span>
      </header>
      <div className="resume-download-wrapper">
  <a
    href={`${import.meta.env.BASE_URL}resume/Akash_Resume.pdf`}
    className="resume-download-btn"
    target="_blank"
    rel="noreferrer"
  >
    <span>Download Resume</span>
    <span className="download-icon">↓</span>
  </a>
</div>

      {/* EDUCATION */}
      <section className="resume-section">
        <h3 className="subsection-title">Education</h3>

        <div className="resume-timeline">
          {education.map((item) => (
            <article className="resume-timeline-item" key={item.title}>
              <span className="resume-timeline-dot"></span>

              <div className="resume-timeline-content">
                <span className="resume-period">{item.period}</span>
                <h4>{item.title}</h4>
                <p className="resume-place">{item.place}</p>

                {item.details.map((detail) => (
                  <p className="resume-detail" key={detail}>
                    {detail}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROFESSIONAL EXPERIENCE */}
      <section className="resume-section">
<h3 className="subsection-title">Professional Experience</h3>

        <div className="resume-timeline">
          {experience.map((item) => (
            <article className="resume-timeline-item" key={item.title}>
              <span className="resume-timeline-dot"></span>

              <div className="resume-timeline-content">
                <span className="resume-period">{item.period}</span>
                <h4>{item.title}</h4>
                <p className="resume-company">{item.company}</p>

                <div className="resume-experience-points">
                  {item.points.map((point) => (
                    <p className="resume-detail" key={point.heading}>
                      <strong>{point.heading}: </strong>
                      {point.description}
                    </p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* COMPETITIVE EXAMS */}
      <section className="resume-section">
        <h3 className="subsection-title">Competitive Exam Achievements</h3>

        <div className="resume-achievement-grid">
          {competitiveExams.map((exam) => (
            <article className="resume-info-card" key={exam.title}>
              <span className="resume-period">{exam.year}</span>
              <h4>{exam.title}</h4>
              <p className="resume-detail">{exam.fullName}</p>

              <div className="exam-rank">
                <span>{exam.rankLabel}</span>
  <strong>{exam.rank}</strong>
</div>
            </article>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="resume-section">
        <h3 className="subsection-title">Certifications</h3>

        <div className="resume-achievement-grid">
          {certifications.map((certificate) => (
            <article
              className="resume-info-card"
              key={certificate.name}
            >
              <div className="resume-certificate-icon">✓</div>
              <h4>{certificate.name}</h4>
              <p className="resume-company">{certificate.provider}</p>
            </article>
          ))}
        </div>
      </section>

      {/* OTHER ACHIEVEMENTS */}
      <section className="resume-section">
        <h3 className="subsection-title">Achievements & Activities</h3>

        <div className="resume-timeline">
          {achievements.map((achievement, index) => (
            <article
              className="resume-timeline-item"
              key={index}
            >
              <span className="resume-timeline-dot"></span>

              <div className="resume-timeline-content">
                <p className="resume-detail">{achievement}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Resume;
