import React from "react";
import "../App.css";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="spidey-footer py-4">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        <div className="footer-left mb-3 mb-md-0">
          <h5 className="text-warning">Contact Me</h5>
          <p className="text-light mb-0">ifrahsayyada2025@gmail.com </p>
        </div>

        <div className="footer-center mb-3 mb-md-0">
          <p className="text-light mb-0">&copy; 2025 Ifrah Sayyada. All rights reserved.</p>
        </div>

        <div className="footer-right d-flex gap-3">
          <a href="https://github.com/ifrahsayyada" target="_blank" rel="noopener noreferrer" className="spidey-link"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/ifrah-sayyada-876a09255/" target="_blank" rel="noopener noreferrer" className="spidey-link"><FaLinkedin /></a>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
