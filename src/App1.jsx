import React from 'react';
import Navbar from "./components/Navbar";

import Home from "./portfolio/Home";
import About from "./portfolio/About";
import Experience from "./portfolio/Experience";
import Skills from "./portfolio/Skills";
import Projects from "./portfolio/Projects";
import Contact from "./portfolio/Contact";

function App1() {
  React.useEffect(() => {
    // Scroll to section if pathname contains /SectionName
    const scrollToId = (sectionName) => {
      const map = {
        home: 'a1',
        about: 'B1',
        experience: 'C1',
        skills: 'D1',
        project: 'E1',
        projects: 'E1',
        contact: 'footer',
      };
      if (!sectionName) return;
      const key = sectionName.toLowerCase();
      const id = map[key];
      if (!id) return;
      const el = document.getElementById(id);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50);
    };

    const path = window.location.pathname || '';
    const parts = path.split('/').filter(Boolean);
    // expected forms:
    // - / -> show Home (no extra action)
    // - /Section -> scroll to that section
    if (parts.length >= 1) {
      scrollToId(parts[0]);
    }

    // handle back/forward navigation
    const onPop = () => {
      const p = (window.location.pathname || '').split('/').filter(Boolean);
      if (p.length >= 1) scrollToId(p[0]);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Home />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </>
  );
}

export default App1;