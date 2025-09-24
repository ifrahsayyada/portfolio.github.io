import React, { useState, useEffect, useRef } from "react";

const AboutSection = () => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  const fullTextLine1 = `B.Tech in CSE-IT with a focus on Data Analytics & Data Science.`;
  const fullTextLine2 = `A developer at heart, a game designer by passion. I build apps, analyze data, and create experiences that feel like saving the world… one line of code at a time.`;

  const [typedText1, setTypedText1] = useState("");
  const [typedText2, setTypedText2] = useState("");
  const [index1, setIndex1] = useState(0);
  const [index2, setIndex2] = useState(0);

  // Typing effect line 1
  useEffect(() => {
    if (index1 < fullTextLine1.length) {
      const timeout = setTimeout(() => {
        setTypedText1(prev => prev + fullTextLine1[index1]);
        setIndex1(index1 + 1);
      }, 40);
      return () => clearTimeout(timeout);
    }
  }, [index1, fullTextLine1]);

  // Typing effect line 2
  useEffect(() => {
    if (index1 === fullTextLine1.length && index2 < fullTextLine2.length) {
      const timeout = setTimeout(() => {
        setTypedText2(prev => prev + fullTextLine2[index2]);
        setIndex2(index2 + 1);
      }, 40);
      return () => clearTimeout(timeout);
    }
  }, [index2, index1, fullTextLine2]);

  // Scroll observer for in-view effect
  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
        setInView(isVisible);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`py-5 ${inView ? "bat-effect" : ""}`}
    >
      <div className="container about-container p-5 rounded shadow-lg">
        <div className="row align-items-center">
          
          {/* Left: Profile Image */}
          <div className="col-md-5 mb-4 mb-md-0 text-center">
            <img
              src="https://via.placeholder.com/250"
              alt="Profile"
              className="img-fluid rounded-circle about-img shadow"
            />
          </div>

          {/* Right: About Content */}
          <div className="col-md-7">
            <h2 className="hero-title mb-4 text-info">About Me</h2>
            <p className="hero-subtitle typing-text mb-3">
              {typedText1}
              <span className="cursor">|</span>
            </p>
            <p className="hero-subtitle typing-text">
              {typedText2}
              <span className="cursor">|</span>
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
