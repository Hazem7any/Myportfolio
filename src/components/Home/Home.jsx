import './Home.css';
import profile from '../../assets/images/photo_2026-01-31_17-48-06.jpg';
import myCV from '../../assets/files/Hazem Hany Samy Zaki -1.pdf';
import { FaGithub } from 'react-icons/fa';
import { MdPreview } from 'react-icons/md';

const Home = () => {
  return (
    <section id="home" className="home">
      <div className="home-content">
        <h1>
         Hi, I'm <span>Hazem Hany<br /> Front-End Developer</span>
        </h1>
        <p>
          I build <span className="highlight">modern</span>, <span className="highlight">responsive</span>, and interactive web interfaces.
        </p>
        <p className="sub-text">
          I turn ideas into interactive digital experiences. Let's build something amazing together!
        </p>
        <div className="home-buttons">
          {/*View CV */}
          <a
            href={myCV}
            target="_blank"
            rel="noopener noreferrer"
            className="btn primary"
          >
            View CV <MdPreview className="btn-icon"/>
          </a>

          {/* GitHub Link */}
          <a
            href="https://github.com/Hazem7any"
            target="_blank"
            rel="noopener noreferrer"
            className="btn secondary"
          >
            GitHub <FaGithub className="btn-icon"/>
          </a>
        </div>
      </div>

      <div className="home-image">
        <img src={profile} alt="profile" />
      </div>
    </section>
  );
};

export default Home;
