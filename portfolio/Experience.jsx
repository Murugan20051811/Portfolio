import React from 'react';
import './css/portfolio.css';

// FIX: was "const experience" (lowercase) — App1.jsx imports as "Experience" (uppercase), must match
const Experience = () => {
  return (
    <div>
      {/* EXPERIENCE SECTION */}
      <div id='C1'>
        <div id='c1'>
          <h2>MY EXPERIENCE</h2>
          <h4>Certifications &amp; Recognitions</h4>
        </div>
        <div id='c2'>
          <h4>Certifications &amp; Licenses</h4>
          <ul id='c22'>
            <li>Programming in Java - NPTEL <a href="https://drive.google.com/file/d/1ep97DWfS2t2B0dtl7jIo8wSsZCYjw-AE/view?usp=sharing" target="_blank" rel="noopener noreferrer">(NPTEL26CS36S768200195)</a></li>
            <li>DSA using Java - GUVI HCL <a href="#" target="_blank" rel="noopener noreferrer">()</a></li>
            <li>Core Java & SQL -Anudhip Foundation <a href="#" target="_blank" rel="noopener noreferrer">()</a></li>
            <li>Java Full-Stack Development - AICTE EduSkills Virtual Internship (10 week) <a href="https://docs.google.com/document/d/18ZzDOeS0Bjk0aRteOizd-NloWAzjtXMbQMXyb7_V5bI/edit?usp=sharing" target="_blank" rel="noopener noreferrer">(C15Y202603M031291691)</a></li>
            <li>Python 101 for Data Science - IBM <a href="https://courses.cognitiveclass.ai/certificates/cb4a083cd7a54b4a8808f0bc6b7d6297" target="_blank" rel="noopener noreferrer">(PY0101EN)</a></li>
            <li>Cybersecurity - TECH MAHINDRA FOUNDATION <a href="https://api-fe.skillindiadigital.gov.in/api/registry-course/getCertificatePresignedUrl/2024011455951629-9390e20a-9cac-48f7-9fb4-35eddca4aeae" target="_blank" rel="noopener noreferrer">(TMCYBERSECURITY)</a></li>
            <li>Mastering Figma: Beginner to Expert UI/UX Design - GUVI HCL <a href="https://www.guvi.in/certificate?id=067ip7BAd01w58E1P0" target="_blank" rel="noopener noreferrer">(067ip7BAd01w58E1P0)</a></li>
            <li>Git & GitHub - Simplilearn | SkillUp 2025 <a href="https://drive.google.com/file/d/1YpCaRiUMyA3cmi4d__G1B6rtfTZ8GyFI/view?usp=sharing" target="_blank" rel="noopener noreferrer">(9025684)</a></li>
          </ul>
          <h4>Recognitions and Awards</h4>
          <ul id='c222'>
            {/* FIX: class="" changed to className="" — JSX does not allow HTML attribute "class" */}
            <li>3rd Place - AI Hackathon(AI & INNOVATION SPRINT) 2026 in MAILAM ENGINEERING COLLEGE <a href="https://drive.google.com/file/d/1nxVh-h-xGz74gZclXrua3cWaARXYxvCZ/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="">(AIHACKATHON)</a></li>
            <li>Topper ( Elite + Gold ) - NPTEL (Programming in Java) IIT Kharagpur(Top 1%) - 2026(Jan - Apr) <a href="https://drive.google.com/file/d/1ep97DWfS2t2B0dtl7jIo8wSsZCYjw-AE/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="">(NPTEL26CS36S768200195)</a></li>
            <li>Round of 3 - English Literary Club 2025 (Conducted by MAILAM ENGINEERING COLLEGE) <a href="https://drive.google.com/file/d/1oyRsjc8wjRxnzxE0yyoPTkUFWYX2rTOb/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="">(ELCCLUBEVENT)</a></li>
            <li>Final Round - National Level Srinivasa Ramanujan Mathematical Competitions 2024 <a href="https://drive.google.com/file/d/18MDQOgvGX4O6TTGGw9h7Xt4sHmP11iDp/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="">(NLSRMC2024)</a></li>
          </ul>
          <h4>Workshop</h4>
          <ul id='c222'>
            <li>MIT(Chennai) - Introduction to Physical AI(AI for Robotics & ROS) <a href="https://drive.google.com/file/d/1tOld25P135XcpdwKYMV6TujdtHNuS83T/view?usp=sharing" target="_blank" rel="noopener noreferrer">(MITWORKSHOP)</a></li>
            <li>NextWave - MCP+AI Automation Workshop (LLM + Function Calling & MCP Workflow) <a href="https://c.webengage.com/lw/g1.jpg?p=eyJsYyI6In4xNWJhMjAxNTMiLCJsIjoiYmE4ODg1YzQwNzNiM2YzYjc3YzEyNmNjMWQwODFlZWEiLCJjIjoiZDYwNTU5MDMtZGY3Ni00YjBkLWI4MWUtMTYwN2M1Mzk2M2UxIiwiZW0iOiJzYXJhbm11cnVnYW42OUBnbWFpbC5jb20iLCJlIjoifjM4NGg1NW0iLCJ2IjoifjZnMDcyNW0iLCJzIjoiMGNhNjcxNjYtOTkwYi00YmZlLWI1ODctYzY4ZjI3NjRjZTc5IiwiaiI6IjRsMzNoOGgiLCJldmVudCI6ImVtYWlsX2NsaWNrIiwiY3RhIjoifjI1ZWQ0M2MxIiwidG9VUkwiOiJodHRwczovL3d3dy5ueHR3YXZlLmNvLmluL21jcC13b3Jrc2hvcC9jb21wbGV0aW9uLWNlcnRpZmljYXRlLW1jcD9jb209VU9FUDZaSjM2SyZ1dG1fc291cmNlPWVtYWlsJnV0bV9jYW1wYWlnbj00LjAtdHJpYmUtYWNhZGVteS1tY3Atd29ya3Nob3AtY2VydGlmaWNhdGUmdXRtX21lZGl1bT1lbWFpbCJ9" target="_blank" rel="noopener noreferrer">(MCPWORKSHOP)</a></li>
            <li>Digital Academy-Generative AI - EduBridge <a href="http://www.edubridgeindia.com/certificate-detail?enrollment_number=EBEON0924937386" target="_blank" rel="noopener noreferrer">(EBEON0924937386)</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// FIX: was "export default experience"
export default Experience;
