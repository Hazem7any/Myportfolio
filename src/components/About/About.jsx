import { useEffect, useState } from "react";
import "./About.css";

const loopNames = ["Hazem Hany Samy Zaki", "Front-End Reactive Developer", "Creative Developer"];

const About = () => {
  const [displayedName, setDisplayedName] = useState("");
  const [nameIndex, setNameIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentName = loopNames[nameIndex];
    const timeout = setTimeout(() => {
      setDisplayedName(currentName.slice(0, charIndex + 1));
      if (charIndex + 1 === currentName.length) {
        setTimeout(() => {
          setCharIndex(0);
          setNameIndex((prev) => (prev + 1) % loopNames.length);
        }, 1200);
      } else {
        setCharIndex(charIndex + 1);
      }
    }, 120);
    return () => clearTimeout(timeout);
  }, [charIndex, nameIndex]);

  // Scroll animation
  useEffect(() => {
    const elements = document.querySelectorAll(".about-text");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <section id="about" className="about">
      <div className="particles"></div>

      <h2 className="section-title">
        About Me
        <span className="underline"></span>
      </h2>

      <h3 className="typing-name gradient-text">
        {displayedName}
        <span className="cursor">|</span>
      </h3>

      <p className="about-text">
        I am a <span className="highlight">Frontend Web Developer</span> with extensive experience in creating{" "}
        <span className="highlight">responsive, user-friendly interfaces</span> using{" "}
        <span className="highlight">HTML, CSS, JavaScript, and React</span>.<br />
        I also have foundational knowledge in <span className="highlight">Full Stack .NET</span>, including{" "}
        <span className="highlight">C#, ASP.NET Core, MVC, and SQL Server</span>.<br />
        Skilled in writing <span className="highlight">clean, maintainable, and scalable code</span>, I am passionate about contributing to{" "}
        <span className="highlight">real-world projects</span> in collaborative environments.<br />
        A <span className="highlight">fast learner</span> with strong problem-solving skills and a continuous improvement mindset.
      </p>
    </section>
  );
};

export default About;
