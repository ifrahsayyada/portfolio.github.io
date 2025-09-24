import React, { useState, useEffect } from "react";
import ProfileImage from "../components/ProfileImage"; // correct relative path


const AboutSection = () => {
  const lines = [
    "B.Tech in CSE-IT with a focus on Data Analytics & Data Science.",
    "A developer at heart, a game designer by passion.",
    "I build apps, analyze data, and create experiences that feel like saving the world… one line of code at a time."
  ];

  const [displayedText, setDisplayedText] = useState([]);
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    if (lineIndex < lines.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => [...prev, lines[lineIndex]]);
        setLineIndex(lineIndex + 1);
      }, 1200); // 1.2s per line
      return () => clearTimeout(timeout);
    }
  }, [lineIndex, lines]);

  return (
    <section id="about" className="py-5 bg-dark text-white">
      <div className="container">
        <div className="row align-items-center">
          
          {/* Left: Profile Image */}
          <div className="col-md-5 mb-4 mb-md-0">
            <ProfileImage />
          </div>

          {/* Right: About Content */}
          <div className="col-md-7">
            <h2 className="hero-title mb-3 text-info">About Me</h2>
            {displayedText.map((line, idx) => (
              <p key={idx} className="hero-subtitle fade-in">{line}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
