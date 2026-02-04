import { useEffect, useRef, useState } from "react";
import "./Experience.css";

const experiences = [
  {
    role: "Full-Stack .NET Trainee",
    company: "Digital Egypt Pioneers Initiative (DEPI 3)",
    duration: "Jun 2025 – Dec 2025",
    description: [
      "Served as Team Leader in DEPI 3 Full-Stack .NET team.",
      "Gained foundational knowledge in ASP.NET Core and MVC architecture.",
      "Participated in freelancing and English improvement sessions."
    ],
  },
  {
    role: "Freelance Front-End Developer",
    company: "Self-employed",
    duration: "Jun 2025 – Present",
    description: [
      "Built responsive front-end solutions using React, Tailwind, and Bootstrap.",
      "Collaborated with clients to deliver functional and visually appealing UI.",
      "Customized Salla e-commerce themes to enhance layouts and UX."
    ],
  },
];

const Experience = () => {
  const [visibleCards, setVisibleCards] = useState([]);
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setVisibleCards((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => card && observer.observe(card));

    return () => {
      cardsRef.current.forEach((card) => card && observer.unobserve(card));
    };
  }, []);

  return (
    <section id="experience" className="experience">
      <h2 className="section-title">Experience</h2>

      <div className="timeline">
        <div className="timeline-line"></div>

        {experiences.map((exp, i) => (
          <div
            className={`timeline-card ${i % 2 === 0 ? "left" : "right"} ${
              visibleCards.includes(i) ? "visible" : ""
            }`}
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            data-index={i}
          >
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <h3>{exp.role}</h3>
              <h4>{exp.company}</h4>
              <span>{exp.duration}</span>
              <ul>
                {exp.description.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
