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
    // If the app is loaded at root (`/`), rewrite URL to `/Murugan18` so Home is the base path
    const pathname = window.location.pathname || '/';
    const partsRoot = pathname.split('/').filter(Boolean);
    if (partsRoot.length === 0) {
      // replace state so browser doesn't create extra history entry
      const newPath = '/Murugan18';
      if (history && history.replaceState) history.replaceState(null, '', newPath);
    }
    // on load, if pathname contains /Murugan18/Section, scroll to that section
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
    // - /Murugan18 -> show Home (no extra action)
    // - /Murugan18/Section -> scroll to that section
    if (parts.length >= 2 && parts[0].toLowerCase() === 'murugan18') {
      scrollToId(parts[1]);
    }

    // handle back/forward navigation
    const onPop = () => {
      const p = (window.location.pathname || '').split('/').filter(Boolean);
      if (p.length >= 2 && p[0].toLowerCase() === 'murugan18') scrollToId(p[1]);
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