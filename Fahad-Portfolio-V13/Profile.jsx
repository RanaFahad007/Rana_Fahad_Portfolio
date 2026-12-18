import React from "react";
import {
  ArrowUpRight,
  MapPin,
  CalendarDays,
  Award,
  Trophy,
  Microscope,
  Atom,
  Globe,
  Smartphone,
  BrainCircuit,
  Database,
  PanelsTopLeft,
  CodeXml,
} from "lucide-react";
const skills = [
  [
    Globe,
    "Web applications",
    "React, JavaScript, HTML, CSS",
    "Responsive storefronts, forms and dashboards that work across screen sizes.",
  ],
  [
    CodeXml,
    "Backend development",
    "Node.js, Express, REST APIs",
    "Connect a web interface to the data and business rules behind it.",
  ],
  [
    Smartphone,
    "Mobile applications",
    "Flutter, Dart, REST APIs",
    "Cross-platform apps with sign-in, group balances and settlements.",
  ],
  [
    Database,
    "Data management",
    "MongoDB, MySQL, SQL, Firestore",
    "Structure products, orders and shared expenses for search and reporting.",
  ],
  [
    BrainCircuit,
    "Machine learning",
    "Python, Flask, scikit-learn",
    "Prepare datasets, compare prediction models and present results in a web interface.",
  ],
  [
    PanelsTopLeft,
    "Development fundamentals",
    "C++, C#, Git, GitHub, VS Code",
    "Object-oriented programming, data structures and algorithms for everyday development.",
  ],
];
const education = [
  [
    "2023 – 2027",
    "BS Computer Science",
    "University of Gujrat",
    "Expected graduation in 2027",
  ],
  [
    "2021 – 2023",
    "Intermediate in Biological Sciences",
    "Punjab College Main Campus Boys, Gujranwala",
    "First Division",
  ],
  ["2019 – 2021", "Matriculation in Sciences", "Allied School", "3rd position"],
];
const courses = [
  ["Google Advanced Data Analytics", "https://www.coursera.org/account/accomplishments/specialization/LLP8ZVPF9EUM"],
  ["Google Advanced Data Analytics Capstone", "https://coursera.org/verify/YQCDORHNZUVB"],
  ["The Power of Statistics", "https://coursera.org/verify/PNPPJ8PGBLJG"],
  ["The Nuts and Bolts of Machine Learning", "https://coursera.org/verify/7T0H4WBDIREE"],
  ["Regression Analysis: Simplify Complex Data", "https://coursera.org/verify/YK6OCMZYTYEV"],
  ["Introduction to Cybersecurity Fundamentals", "https://coursera.org/verify/AGL8F6KWCIO6"],
  ["Accelerate Your Job Search with AI", "https://coursera.org/verify/OKTKLUPU2KOK"],
  ["AI for App Building", "https://coursera.org/verify/IQXTOQFJP1B3"],
  ["Discover the Art of Prompting", "https://coursera.org/verify/2EPK3L9BCXI7"],
  ["Foundations of Data Science", "https://coursera.org/verify/3BA95ZCMI6OT"],
  ["Go Beyond the Numbers: Translate Data into Insights", "https://coursera.org/verify/VX9A6JJZFPKI"],
  ["Introduction to AI", "https://coursera.org/verify/IVSRJY3YP9Z0"],
  ["Maximize Productivity With AI Tools", "https://coursera.org/verify/4Z2K1Q6Y8C5J"],
  ["Stay Ahead of the AI Curve", "https://coursera.org/verify/TX32PVTWJSRZ"],
  ["Use AI Responsibly", "https://coursera.org/verify/FY0QJMYSGUU3"],
  ["Foundations of Cybersecurity", "https://coursera.org/verify/WIWLOYQKH889"],
];
export function Profile() {
  return (
    <>
      <section id="About" className="wrap block bio reveal">
        <img
          loading="lazy"
          src="fahad_portrait.webp"
          alt="Rana Muhammad Fahad "
          width="700"
          height="929"
        />
        <div>
          <small>About me</small>
          <h2>
            Rana Muhammad Fahad<span>.</span>
          </h2>
          <div className="loc">
            <MapPin size={17} /> Lahore, Punjab, Pakistan
          </div>
          <p>
            I’m a full stack and Flutter developer studying Computer Science at
            the University of Gujrat. I build web and mobile tools that help
            people manage everyday tasks, from splitting a bill with friends to
            managing a clinic’s user accounts.
          </p>
          <p>
            My web development toolkit is the MERN stack. For mobile apps, I use
            Flutter and Dart. I also work with Python and Flask. In my career
            recommendation project, I compared three machine learning models and
            built a web interface that turns predictions into a report.
          </p>
          <p>
            I’m open to international remote roles, paid internships and
            freelance projects. I’m based in Lahore and work with teams
            remotely.
          </p>
          <a
            className="link"
            href="Rana-Fahad-Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Read my résumé <ArrowUpRight />
          </a>
        </div>
      </section>
      <section id="Skills" className="tint">
        <div className="wrap block reveal">
          <small>Skills & services</small>
          <h2>
            What I work on<span>.</span>
          </h2>
          <div className="skills">
            {skills.map(([I, title, tools, body]) => (
              <div key={title}>
                <I size={29} color="currentColor" />
                <h3>{title}</h3>
                <p>{body}</p>
                <strong>{tools}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="Education" className="wrap block reveal">
        <small>Academic background</small>
        <h2>
          Education<span>.</span>
        </h2>
        <ol className="academic">
          {education.map(([year, title, school, honor], i) => {
            const Subject = i === 1 ? Microscope : Atom;
            const Badge = i === 0 ? CalendarDays : i === 1 ? Award : Trophy;
            return (
              <li key={year}>
                <div className="study">
                  <div className="study-meta">
                    {i !== 0 && <Subject aria-hidden="true" size={26} />}
                    <span>{year}</span>
                    {i === 0 && (
                      <span className="progress-label">In progress</span>
                    )}
                  </div>
                  <h3>{title}</h3>
                  <p>{school}</p>
                  <div className="study-result">
                    <Badge aria-hidden="true" size={18} />
                    {honor}
                  </div>
                </div>
                {i === 0 && (
                  <img
                    className="cap"
                    src="education.webp"
                    alt=""
                    loading="lazy"
                    width="1080"
                    height="720"
                  />
                )}
              </li>
            );
          })}
        </ol>
        <div id="credentials">
          <small>Training & credentials</small>
          <h2>
            Certifications<span>.</span>
          </h2>
          <div className="courses">
            {courses.map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${name} on Coursera (opens in a new tab)`}
              >
                <span>{name}</span>
                <strong>
                  Verify <ArrowUpRight size={16} aria-hidden="true" />
                </strong>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
