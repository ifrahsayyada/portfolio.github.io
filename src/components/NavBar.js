import React, { useState, useEffect } from "react";
import "../App.css"; // make sure this points to your CSS

const NavBar = ({ theme, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`spidey-navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container d-flex align-items-center position-relative py-2">
        <a className="spidey-brand fw-bold position-absolute start-0" href="#hero">
          Ifrah.
        </a>
        <div className="mx-auto">
          <ul className="spidey-nav-list d-flex gap-4 mb-0">
            <li><a className="spidey-link" href="#about">About</a></li>
            <li><a className="spidey-link" href="#projects">Projects</a></li>
            <li><a className="spidey-link" href="#skills">Skills</a></li>
            <li><a className="spidey-link" href="#contact">Contact</a></li>
          </ul>
        </div>
        <button
          className="btn btn-sm btn-outline-warning ms-3 position-absolute end-0"
          style={{top: '50%', transform: 'translateY(-50%)'}}
          onClick={toggleTheme}
        >
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
