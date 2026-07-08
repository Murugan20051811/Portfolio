import React from 'react';
import { FaLinkedin, FaGithub, FaTelegram, FaInstagram, FaYoutube, FaEnvelope } from "react-icons/fa";
import './css/portfolio.css';

// FIX: was "const contact" (lowercase) — App1.jsx imports as "Contact" (uppercase), must match
const Contact = () => {
  return (
    <div>
      {/* FOOTER */}
      <footer id='footer'>
        <div style={{marginBottom: '30px'}}>
          <h2 style={{fontSize: '32px', marginBottom: '10px', color: '#00d4ff'}}>Get In Touch</h2>
          <p style={{fontSize: '16px', marginBottom: '30px'}}>Feel free to reach out to me through any of these channels</p>
          
          <div style={{display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', marginBottom: '30px'}}>
            <a href="https://www.linkedin.com/in/murugan18" target="_blank" rel="noopener noreferrer" style={{color: '#00d4ff', textDecoration: 'none', fontSize: '18px', transition: 'all 0.3s ease'}} onMouseOver={(e) => e.target.style.color = '#00ff88'} onMouseOut={(e) => e.target.style.color = '#00d4ff'}><FaLinkedin size={24} /> LinkedIn</a>
            <a href="https://github.com/Murugan20051811" target="_blank" rel="noopener noreferrer" style={{color: '#00d4ff', textDecoration: 'none', fontSize: '18px', transition: 'all 0.3s ease'}} onMouseOver={(e) => e.target.style.color = '#00ff88'} onMouseOut={(e) => e.target.style.color = '#00d4ff'}><FaGithub size={24} /> GitHub</a>
            <a href="mailto:saranmurugan69@gmail.com" style={{color: '#00d4ff', textDecoration: 'none', fontSize: '18px', transition: 'all 0.3s ease'}} onMouseOver={(e) => e.target.style.color = '#00ff88'} onMouseOut={(e) => e.target.style.color = '#00d4ff'}><FaEnvelope size={24} /> Email</a>
            <a href="http://t.me/Saran200511" target="_blank" rel="noopener noreferrer" style={{color: '#00d4ff', textDecoration: 'none', fontSize: '18px', transition: 'all 0.3s ease'}} onMouseOver={(e) => e.target.style.color = '#00ff88'} onMouseOut={(e) => e.target.style.color = '#00d4ff'}><FaTelegram size={24} /> Telegram</a>
          </div>
        </div>
        
        <p>&copy; <strong>2026 Murugan M.</strong> All rights reserved. | Crafted with passion & code.</p>
      </footer>
    </div>
  );
};

// FIX: was "export default contact"
export default Contact;