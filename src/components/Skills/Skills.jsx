import { useEffect, useRef } from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaCogs,
  FaCode,
  FaDatabase,
  FaGitAlt,
  FaUsers,
  FaLightbulb,
  FaClock,
} from "react-icons/fa";
import "./Skills.css";

const skillsData = [
  {
    category: "Front-End",
    skills: [
      { name: "HTML5", level: 90, icon: <FaHtml5 /> },
      { name: "CSS3", level: 85, icon: <FaCss3Alt /> },
      { name: "Tailwind CSS", level: 80, icon: <FaCss3Alt /> },
      { name: "Bootstrap", level: 80, icon: <FaCss3Alt /> },
      { name: "JavaScript", level: 80, icon: <FaJsSquare /> },
      { name: "React", level: 75, icon: <FaReact /> },
      { name: "Razor Views", level: 70, icon: <FaCode /> },
    ],
  },
  {
    category: "Back-End (Basic)",
    skills: [
      { name: "C#", level: 70, icon: <FaCode /> },
      { name: "ASP.NET Core", level: 65, icon: <FaCogs /> },
      { name: "Entity Framework ", level: 65, icon: <FaDatabase /> },
      { name: "LINQ", level: 70, icon: <FaLightbulb /> },
      { name: "SQL Server", level: 70, icon: <FaDatabase /> },
      { name: "RESTful APIs", level: 65, icon: <FaCogs /> },
    ],
  },
  {
    category: "Tools & Workflow",
    skills: [
      { name: "Git", level: 75, icon: <FaGitAlt /> },
      { name: "Visual Studio", level: 80, icon: <FaUsers /> },
      { name: "VS Code", level: 85, icon: <FaUsers /> },
    ],
  },
];

const Skills = () => {
  const countersRef = useRef({});
  const cardsRef = useRef({});
  const triggered = useRef({}); 

  useEffect(() => {
    const handleScroll = () => {
      skillsData.forEach((category) => {
        category.skills.forEach((skill) => {
          const card = cardsRef.current[skill.name];
          if (!card || triggered.current[skill.name]) return;

          const rect = card.getBoundingClientRect();
          const windowHeight = window.innerHeight;

          if (rect.top < windowHeight - 100) {
            triggered.current[skill.name] = true;

            // Animate progress bar
            let start = 0;
            const duration = 1500; 
            const increment = skill.level / (duration / 20);

            const counter = countersRef.current[skill.name];
            const fill = card.querySelector(".progress-fill");

            const interval = setInterval(() => {
              start += increment;
              if (start >= skill.level) {
                start = skill.level;
                clearInterval(interval);
              }
              if (counter) counter.innerText = `${Math.floor(start)}%`;
              if (fill) fill.style.width = `${Math.floor(start)}%`;
            }, 20);

            // Animate card from left
            card.style.transform = "translateX(0)";
            card.style.opacity = 1;
          }
        });
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); 
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="skills" className="skills">
      <h2 className="section-title">Skills</h2>

      {skillsData.map((category, idx) => (
        <div key={idx} className="category-section">
          <h3 className="sub-title">{category.category}</h3>
          <div className="technical-skills">
            {category.skills.map((skill, i) => (
              <div
                className="tech-card"
                key={i}
                ref={(el) => (cardsRef.current[skill.name] = el)}
              >
                <div className="tech-icon">{skill.icon}</div>
                <h4 className="tech-name">{skill.name}</h4>
                <div className="progress-bar">
                  <div className="progress-fill"></div>
                </div>
                <span
                  className="tech-percent"
                  ref={(el) => (countersRef.current[skill.name] = el)}
                >
                  0%
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Skills;
