import React from 'react';
import './css/portfolio.css';

// FIX: was "const projects" (lowercase) — App1.jsx imports as "Projects" (uppercase), must match
const Projects = () => {
  return (
    <div>
      {/* PROJECTS SECTION */}
      <div id='E1'>
        <h1>My Projects</h1>
        <div className='projects-container'>
          <div className='project-card'>
            <h3>Train - Smart Footer Safety System</h3>
            <p>An innovative IoT safety system designed to reduce the gap between train and platform. This project uses an ESP32-controlled mechanism to automatically deploy a footer plate when the train stops, ensuring safer boarding and preventing accidents, especially for elderly and differently-abled passengers.</p>
            <p className='tech-stack'>ESP32 • IoT • Sensors • Servo Motor • Buzzer Alert</p>
            <a href="" className='project-link'>View Project →</a>
          </div>
          <div className='project-card'>
            <h3>QR Code Generator</h3>
            <p>A full-featured QR code generator application built with React. Generate, customize, and download QR codes with ease.</p>
            <p className='tech-stack'>React • JavaScript • API Integration</p>
            <a href="https://github.com/Murugan20051811/Qr-code_generator" target="_blank" rel="noopener noreferrer" className='project-link'>View Project →</a>
          </div>
          <div className='project-card'>
            <h3>BMI Calculator</h3>
            <p>Interactive BMI calculator with real-time calculations and health status indicators. Built with React and Bootstrap for responsive design.</p>
            <p className='tech-stack'>React • Bootstrap • State Management</p>
            <a href="https://github.com/Murugan20051811/Bmi_Calculator/tree/main" target="_blank" rel="noopener noreferrer" className='project-link'>View Project →</a>
          </div>
          <div className='project-card'>
            <h3>Simple Advice App</h3>
            <p>A fun application that fetches random advice and dog images using public APIs. Features smooth UI and real-time data fetching.</p>
            <p className='tech-stack'>React • APIs • Async/Await</p>
            <a href="https://github.com/Murugan20051811/Simple_Advice-_App" target="_blank" rel="noopener noreferrer" className='project-link'>View Project →</a>
          </div>
          <div className='project-card'>
            <h3>Pay Roll System</h3>
            <p>A comprehensive payroll management system designed to automate employee salary processing, including attendance tracking, salary calculation, and payslip generation.</p>
            <p className='tech-stack'>Java • MySQL • JDBC • OOP • Database Management</p>
            <a href="https://github.com/Murugan20051811/PayRollSystem" target="_blank" rel="noopener noreferrer" className='project-link'>View Project →</a>
          </div>
          <div className='project-card'>
            <h3>Spam Detection with AI</h3>
            <p>An AI-powered spam detection application designed to classify messages as spam or legitimate using machine learning techniques.</p>
            <p className='tech-stack'>Python • Machine Learning • NLP • Scikit-learn</p>
            <a href="https://github.com/Murugan20051811/Spam-detection-with-AI-app" target="_blank" rel="noopener noreferrer" className='project-link'>View Project →</a>
          </div>
          <div className='project-card'>
            <h3>AI Agent Project (Simple ChatGPT Model)</h3>
            <p>An intelligent AI agent application that transforms user prompts into meaningful actions, simulating a simplified ChatGPT-like system with natural language understanding.</p>
            <p className='tech-stack'>Python • NLP • APIs • Async/Await</p>
            <a href="https://github.com/Murugan20051811/AI-Agent-Project.git" target="_blank" rel="noopener noreferrer" className='project-link'>View Project →</a>
          </div>
        </div>
      </div>
    </div>
  );
};

// FIX: was "export default projects"
export default Projects;