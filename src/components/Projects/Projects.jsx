// Projects.jsx
import { useState, useEffect } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "./Projects.css";

const projects = [
  {
    title: "Bookify – Hotel Reservation System",
    images: Array.from({ length: 18 }, (_, i) => `/Images/${i + 1}.jpg`),
    skills: ["HTML", "CSS", "JavaScript", "Razor", "ASP.NET MVC"],
    role: "Front-End Developer (Admin Panel – Razor Views)",
    narrative: `
I was responsible for designing the complete 
<span class="highlight">UI/UX in Figma</span>, covering all layouts, screens, 
and user flows with a strong focus on usability and consistency.  
I developed the <span class="highlight">Admin Panel interfaces</span> using 
Razor Views within an ASP.NET MVC application, including interactive dashboards 
that display system statistics and booking data.  

The project involved building full 
<span class="highlight">CRUD interfaces</span> for room management, room types, 
bookings, and user administration. I worked extensively with 
<span class="highlight">strongly typed Razor Views</span> and ViewModels to ensure 
clean data binding and maintainable code.  

Additionally, I implemented 
<span class="highlight">form validation</span> using MVC model validation, utilized 
partial views and shared layouts to create reusable UI components, and integrated 
all front-end views seamlessly with MVC controllers following standard 
<span class="highlight">MVC architecture</span>.
    `,
    demo: "#",
    github: "#",
  },
];

const Projects = () => {
  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll(".fade-slide");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("show");
        });
      },
      { threshold: 0.2 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const nextSlide = () => {
    setFade(true);
    setTimeout(() => {
      setCurrent((prev) => (prev + 1) % projects[0].images.length);
      setFade(false);
    }, 300);
  };

  const prevSlide = () => {
    setFade(true);
    setTimeout(() => {
      setCurrent((prev) =>
        prev === 0 ? projects[0].images.length - 1 : prev - 1
      );
      setFade(false);
    }, 300);
  };

  return (
    <section id="projects" className="projects">
      <h2 className="section-title">Projects</h2>

      {projects.map((project, index) => (
        <div className="project-card fade-slide" key={index}>
          {/* Slider */}
          <div className="project-top">
            <img
              src={project.images[current]}
              alt={`project-slide-${current + 1}`}
              className={`slide-img ${fade ? "fade-out" : ""}`}
            />
            <button className="prev" onClick={prevSlide}>
              ‹
            </button>
            <button className="next" onClick={nextSlide}>
              ›
            </button>
          </div>

          {/* Content */}
          <div className="project-bottom">
            <h3>{project.title}</h3>

            {/* Skills */}
            <div className="project-skills">
              {project.skills.map((skill, i) => (
                <span key={i} className="skill">
                  {skill}
                </span>
              ))}
            </div>

            {/* Role */}
            <div className="project-role">
              <span className="role-label">Role :</span>
              <span className="role-text">{project.role}</span>
            </div>

            {/* Narrative */}
            <p
              className="project-narrative"
              dangerouslySetInnerHTML={{ __html: project.narrative }}
            />

            {/* Buttons */}
            <div className="project-buttons">
              <a
                href="https://youtu.be/C-05wXqHjjc"
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Demo Video
              </a>

              <a
                href="https://github.com/Hazem7any/Bookify"
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub /> GitHub
              </a>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Projects;
