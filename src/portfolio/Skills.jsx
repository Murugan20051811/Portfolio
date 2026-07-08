import React from 'react';
import './css/portfolio.css';

// FIX: was "const skills" (lowercase) — App1.jsx imports as "Skills" (uppercase), must match
const Skills = () => {
  return (
    <div>
      {/* SKILLS SECTION */}
      <div id='D1'>
        <h1>My Skills</h1>
        <div id='skills-container'>
          <div className='skill-category'>
            <h4>PROGRAMMING LANGUAGES</h4>
            <div className='skill-item'><h5>Java (Core & OOPs)</h5></div>
            <div className='skill-item'><h5>JavaScript</h5></div>
            <div className='skill-item'><h5>C Programming</h5></div>
            <div className='skill-item'><h5>Python for Data Science</h5></div>
          </div>
          <div className='skill-category'>
            <h4>WEB DEVELOPMENT & DATABASE</h4>
            <div className='skill-item'><h5>HTML, CSS ( Bootstrap )</h5></div>
            <div className='skill-item'><h5>React.js</h5></div>
            <div className='skill-item'><h5>SQL & NoSQL(MongoDB)</h5></div>
            <div className='skill-item'><h5>Git & GitHub</h5></div>
          </div>
          <div className='skill-category'>
            <h4>TRENDING AI TECHNOLOGY</h4>
            <div className='skill-item'><h5>MCP</h5></div>
            <div className='skill-item'><h5>Promt Engineering</h5></div>
            <div className='skill-item'><h5> RAG  & n8n</h5></div>
            <div className='skill-item'><h5>GenAI & Agentic AI Foundation </h5></div>
          </div>
        </div>
      </div>
    </div>
  );
};

// FIX: was "export default skills"
export default Skills;