import React, { useState, useEffect } from "react";

const Hero = () => {
  // new punchy subtitle words
  const words = ["Debugging", "bugs.", "Deploying", "justice.", "Saving", "worlds."];
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < words.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + (prev ? " " : "") + words[index]);
        setIndex(index + 1);
      }, 500); // slightly faster for sassier effect
      return () => clearTimeout(timeout);
    }
  }, [index, words]);

  return (
    <section id="hero" className="hero-section">
      <h1 className="hero-title">
        Heroes? Nah.
      </h1>
      <h1 className="hero-title">
        The world needs someone who <span className="highlight-code">codes justice</span>.
      </h1>
      <p className="hero-subtitle">{displayedText}</p>
    </section>
  );
};

export default Hero;
