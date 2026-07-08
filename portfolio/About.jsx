import React from 'react';
import './css/portfolio.css';

// NO CHANGES NEEDED — export name "About" already matches App1.jsx import
export const About = () => {
  return (
    <div>
      {/* ABOUT SECTION */}
      <div id='B1'>
        <div id="B2">
          <img id='b1' src='/JS/IMG2.jpg' alt='Profile' className='p' />
        </div>
        <div id='about-content'>
          <h2 id='h22'>About Me</h2>
          <h1 id='b2'>Aspiring Software | Full-Stack Developer</h1>
          <p id='b3'>I am <span className='b1'>Murugan M</span>, a passionate developer with expertise in building modern web applications and a strong interest in emerging technologies.</p>
          <p id='b4'>
               I specialize in creating efficient, scalable, and user-friendly applications using React, JavaScript, and full-stack development technologies. Alongside web development, I am actively exploring the fields of Artificial Intelligence (AI), Machine Learning (ML), and Data Analytics, where I enjoy transforming data into meaningful insights and developing intelligent solutions to real-world problems.<br/>

          <p id="z1">With a strong foundation in computer science, I am committed to continuous learning, solving complex challenges, and delivering high-quality, impactful software solutions. I am always eager to expand my technical skills and contribute to innovative projects that combine software engineering with AI-driven technologies.</p>
          </p>
          <div id='b5'>
            <h3>Education</h3>
            <p>College : Mailam Engineering College (Anna University), Villupuram</p>
            <p>Email : saranmurugan69@gmail.com</p>
          </div>
          <a id='b6' href="https://docs.google.com/document/d/1zDOafkF6lnyCJvgwl3U-d-TmkkxmTvOs/edit?usp=sharing&ouid=101515573501631006582&rtpof=true&sd=true" target='_blank' rel="noopener noreferrer" className="btn-download">Download Resume</a>
        </div>
      </div>
    </div>
  );
};

export default About;