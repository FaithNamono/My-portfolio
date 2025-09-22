import React, { useRef, useState } from "react";
import "./App.css";
import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaGithub,
  FaTiktok,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import emailjs from "@emailjs/browser";

function App() {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_wtpjfoa", // replace with your service ID
        "template_7x39wvf", // replace with your template ID
        form.current,
        "lLxXbD207vongIPvV" // replace with your public key
      )
      .then(
        () => {
          alert("✅ Your message was sent successfully! I will get back to you shortly.");
          form.current.reset();
          setLoading(false);
        },
        (error) => {
          console.error("FAILED...", error.text);
          alert("❌ Something went wrong, please try again later.");
          setLoading(false);
        }
      );
  };

  return (
    <div className="portfolio">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <img src="/logo2.png" alt="Faith Logo" className="navbar-logo" />
          <span>Namono Faith</span>
        </div>
        <ul className="nav-links">
          <li><a href="#home" className="active">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
  <div className="hero-content">
    <h4>👋 Hello, I am</h4>
    <h1><span className="highlight"><b>Namono Faith</b></span></h1>
    <h2>Developer | Designer </h2>
    <p>
      Building creative web solutions and empowering youth through tech.
    </p>
    <div className="hero-buttons">
      <a href="#contact" className="btn">Hire Me</a>
      <a href="#projects" className="btn secondary">My Work</a>
    </div>
  </div>
</section>


      {/* About Section */}
      <section id="about" className="about">
        <h2>About Me</h2>
        <div className="about-grid">
          <div className="about-image">
            <img src="/img2.jpg" alt="Namono Faith" />
          </div>
          <div className="about-text">
            <p> I’m <strong>Namono Faith</strong>, a passionate Computer Science student, 
        creative developer and graphics designer. I enjoy blending technology and design 
        to craft digital solutions that make a real impact.
            </p>
            <p>I love creating websites and applications that are simple, elegant, and user-friendly.  
        My dream is to inspire the next generation of tech leaders, especially young women in STEM.</p>
             <p>
        Beyond coding, I love mentoring young people, exploring new ideas 
        and finding ways technology can empower communities in Uganda and beyond.  
      </p>
            <p>

            </p>
            <div className="skills">
              <div className="skill"><span>Web Design</span><div className="bar"><div style={{width:"90%"}}></div></div></div>
              <div className="skill"><span>Graphics Design</span><div className="bar"><div style={{width:"95%"}}></div></div></div>
              <div className="skill"><span>React & Flask Development</span><div className="bar"><div style={{width:"85%"}}></div></div></div>
              <div className="skill"><span>PostgreSQL & Databases</span><div className="bar"><div style={{width:"80%"}}></div></div></div>
              
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="services">
        <h2>Services</h2>
        <div className="service-cards">
          <div className="card">💻 <h3>Web Development</h3><p>Building modern, responsive websites and web apps with React + Flask.</p></div>
          <div className="card">🎨 <h3>Graphics Design</h3><p>Brand identity, logos, and visual designs that stand out.</p></div>
          <div className="card">📱 <h3>Mobile-Friendly Apps</h3><p>Designing mobile-first applications with beautiful UI & UX.</p></div>
          <div className="card">📊 <h3>Research Projects</h3><p>ICT solutions for e-learning, GBV reporting & youth empowerment.</p></div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="projects">
  <h2>Featured Projects</h2>
  <p className="projects-intro">
    Here are some of the projects I’ve worked on that showcase my skills
    in web development, research, and design.
  </p>
  
  <div className="project-grid">
    <div className="project-card">
      <div className="icon">📚</div>
      <h3>Book Management System</h3>
      <p>A web app with CRUD operations and search functionality using JavaScript and LocalStorage.</p>
      <a href="https://github.com/FaithNamono/book-management-system" target="_blank" rel="noreferrer" className="btn secondary">View on GitHub</a>
    </div>

  
    <div className="project-card">
      <div className="icon">🛡️</div>
      <h3>GBV Reporting App</h3>
      <p>A mobile-based reporting and support system for gender-based violence victims and communities.</p>
      <a href="https://github.com/FaithNamono/RESEARCH-METHOD-GROUP-WORK" target="_blank" rel="noreferrer" className="btn secondary">View on GitHub</a>
    </div>

    <div className="project-card">
      <div className="icon">🤝</div>
      <h3>Smirk International Uganda Website</h3>
      <p>A static website built with HTML, CSS, and JavaScript for Smirk International Uganda NGO.</p>
      <a href="https://github.com/FaithNamono/smirk-website" target="_blank" rel="noreferrer" className="btn secondary">View on GitHub</a>
    </div>
  </div>
</section>


      {/* Contact */}
      <section id="contact" className="contact">
        <div className="contact-container">
          <h2>Contact Me</h2>
          <p className="contact-intro">
            Let’s work together! Whether you have a project idea, a collaboration
            proposal or just want to say hi, I’d love to hear from you.
          </p>
          <div className="contact-info">
            <p><FaEnvelope className="icon" /> <a href="mailto:faithnamono4@gmail.com">faithnamono4@gmail.com</a></p>
            <p><FaMapMarkerAlt className="icon" /> Kabowa, Rubaga Division, Wakiso, Uganda</p>
          </div>

          <form ref={form} onSubmit={sendEmail} className="contact-form">
            <input type="text" name="user_name" placeholder="Your Name" required />
            <input type="email" name="user_email" placeholder="Your Email" required />
            <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
            <button type="submit" disabled={loading}>{loading ? "Sending..." : "Send Message"}</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-columns">
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <p>Email: faithnamono4@gmail.com</p>
            <p>Location: Kabowa, Rubaga Division, Kampala, Uganda</p>
            <p>Tell: +256 740256465/ +256 762743136</p>
          </div>
          <div>
            <h4>Socials</h4>
            <div className="contact-socials">
              <a href="https://github.com/faithnamono" target="_blank" rel="noreferrer"><FaGithub /></a>
              <a href="https://linkedin.com/in/faithnamono" target="_blank" rel="noreferrer"><FaLinkedin /></a>
              <a href="https://twitter.com/faithmoonz" target="_blank" rel="noreferrer"><FaTwitter /></a>
              <a href="https://facebook.com/faithmoonz" target="_blank" rel="noreferrer"><FaFacebook /></a>
              <a href="https://tiktok.com/@moonzfey" target="_blank" rel="noreferrer"><FaTiktok /></a>
            </div>
          </div>
        </div>
        <p className="footer-bottom">© 2025 Namono Faith | All rights reserved</p>
      </footer>
    </div>
  );
}

export default App;
