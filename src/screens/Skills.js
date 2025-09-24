import React from "react";
import "../App.css";
import { 
  FaHtml5, FaCss3, FaReact, FaSalesforce, FaPython, FaRaspberryPi 
} from "react-icons/fa";
import { DiJavascript } from "react-icons/di";
import { SiHiveBlockchain, SiAmazoncloudwatch, SiAdobe } from "react-icons/si";
import { RiNodejsLine } from "react-icons/ri";
import { CgFigma } from "react-icons/cg";

const technicalSkills = [
  { name: "HTML5", icon: <FaHtml5 color="#E34F26" /> },
  { name: "CSS3", icon: <FaCss3 color="#1572B6" /> },
  { name: "JavaScript", icon: <DiJavascript color="#F7DF1E" /> },
  { name: "React.js", icon: <FaReact color="#61DAFB" /> },
  { name: "Blockchain", icon: <SiHiveBlockchain color="#0F0F0F" /> },
  { name: "Salesforce AI", icon: <FaSalesforce color="#179CF0" /> },
  { name: "AWS Cloud", icon: <SiAmazoncloudwatch color="#FF9900" /> },
  { name: "Node.js", icon: <RiNodejsLine color="#339933" /> },
  { name: "Python", icon: <FaPython color="#3776AB" /> },
  { name: "Raspberry Pi", icon: <FaRaspberryPi color="#C51A4A" /> },
];

const tools = [
  { name: "Figma", icon: <CgFigma color="#F24E1E" /> },
  { name: "Adobe Suite", icon: <SiAdobe color="#FF0000" /> },
];

const Skills = () => {
  return (
    <section id="skills" className="py-5 bg-dark text-white">
      <div className="container">
        <h2 className="text-center text-info mb-5 hero-title">Technical Skills & Tools</h2>
        <div className="row g-4">
          {/* Technical Skills */}
          <div className="col-lg-6">
            <div className="skills-container p-4 rounded-3">
              <h4 className="text-warning mb-4">Technical Skills</h4>
              <div className="skills-icons d-flex flex-wrap gap-3">
                {technicalSkills.map((skill, idx) => (
                  <div key={idx} className="skill-card d-flex flex-column justify-content-center align-items-center">
                    <div className="icon">{skill.icon}</div>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tools */}
          <div className="col-lg-6">
            <div className="tools-container p-4 rounded-3">
              <h4 className="text-warning mb-4">Tools</h4>
              <div className="tools-icons d-flex flex-wrap gap-3">
                {tools.map((tool, idx) => (
                  <div key={idx} className="skill-card d-flex flex-column justify-content-center align-items-center">
                    <div className="icon">{tool.icon}</div>
                    <span className="skill-name">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
