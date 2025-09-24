import React from "react";
import "../App.css";

const projects = [
  {
    title: "Voice Calculator",
    duration: "Sep-Dec 2023",
    tech: "Python, Tkinter, SpeechRecognition, PyGame",
    desc: "Voice-activated calculator with hands-free command processing.",
    link: "https://github.com/ifrahsayyada/voice-calculator.git"
  },
  {
    title: "Gas Sensor System (IoT)",
    duration: "Jul-Aug 2024",
    tech: "Python, Raspberry Pi, AWS IoT, MQTT",
    desc: "Real-time gas monitoring system with cloud alerts and AI integration.",
    link: "https://github.com/ifrahsayyada"
  },
  {
    title: "Salesforce AI Workflow",
    duration: "Jan-Feb 2025",
    tech: "Salesforce Flow, Einstein AI, Lightning",
    desc: "Automated lead management and custom analytics dashboards.",
    link: "https://github.com/ifrahsayyada"
  },
  {
    title: "React.js E-Commerce App",
    duration: "Aug 2024",
    tech: "React.js, Redux, MERN, Bootstrap",
    desc: "SPA phone retail platform with responsive UI and full CRUD operations.",
    link: "https://github.com/ifrahsayyada"
  },
  {
    title: "Weather App",
    duration: "Jan-Mar 2024",
    tech: "React.js, OpenWeather API",
    desc: "Real-time weather information app with responsive UI.",
    link: "https://github.com/ifrahsayyada"
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-5 bg-dark text-white">
      <div className="container">
        <h2 className="text-center text-info mb-5 hero-title">Projects</h2>
        <div className="row g-4 mb-4 align-items-stretch">
          {projects.map((proj, idx) => (
            <div className="col-lg-4 col-md-6 col-sm-12 d-flex" key={idx}>
              <div className="project-card d-flex flex-column justify-content-between p-4 rounded-3 w-100 h-100" style={{minHeight: '260px'}}>
                <div>
                  <h4 className="project-title">{proj.title}</h4>
                  <small className="text-muted">{proj.duration} | {proj.tech}</small>
                  <p className="project-desc mt-2">{proj.desc}</p>
                </div>
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-explore mt-3 text-center"
                >
                  Explore More
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
