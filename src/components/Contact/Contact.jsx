import "./Contact.css";
import { FaEnvelope, FaPhoneAlt, FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
<section className="contact" id="contact">
      <h2 className="section-title">Request a Service</h2>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p>I'd love to hear from you! Feel free to reach out via any method below:</p>
          <ul>
            <li>
              <FaEnvelope className="icon" /> 
              <a href="mailto:7azem.hany@gmail.com"> 7azem.hany@gmail.com</a>
            </li>
            <li>
              <FaPhoneAlt className="icon" /> 
              <a href="tel:+201095712791">( +20 ) 1095712791</a>
            </li>
            <li>
              <FaGithub className="icon" /> 
              <a href="https://github.com/Hazem7any" target="_blank">github.com/Hazem7any</a>
            </li>
            <li>
              <FaLinkedin className="icon" /> 
              <a href="https://www.linkedin.com/in/hazem-7any" target="_blank">linkedin.com/in/hazem-7any</a>
            </li>
          </ul>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Describe your request..." />
          <button type="submit">Send Request</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
