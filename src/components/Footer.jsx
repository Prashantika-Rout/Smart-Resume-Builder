import "./Footer.css";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="footer" id="contact">
      <div className="footer-content">

        {/* Logo Section */}
        <div
          className="footer-logo"
          onClick={() => scrollToSection("home")}
        >
          SmartResume
        </div>

        {/* Navigation Links */}
        <nav className="footer-links">
          <button onClick={() => scrollToSection("home")}>Home</button>
          <button onClick={() => scrollToSection("features")}>Features</button>
          <button onClick={() => scrollToSection("about")}>About</button>
          <button onClick={() => scrollToSection("contact")}>Contact</button>
        </nav>

        {/* Social Icons */}
        <div className="footer-socials">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <FaTwitter />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>
        </div>

        {/* Copyright */}
        <div className="footer-copy">
          &copy; {new Date().getFullYear()} SmartResume. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
