import React, { useEffect, useState } from 'react';

const navItems = [
  { id: 'a1', label: 'HOME' },
  { id: 'B1', label: 'ABOUT' },
  { id: 'C1', label: 'EXPERIENCE' },
  { id: 'D1', label: 'SKILLS' },
  { id: 'E1', label: 'PROJECT' },
  { id: 'footer', label: 'CONTACT' },
];

const scrollToId = (id, setUserClicked, setActive) => (e) => {
  e.preventDefault();
  // mark that the user explicitly clicked — keep active until another click
  setUserClicked(true);
  setActive(id);
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
  // update the URL pathname (e.g. /Murugan18/Home) without reloading
  try {
    const label = navItems.find((n) => n.id === id)?.label || '';
    const title = label.charAt(0).toUpperCase() + label.slice(1).toLowerCase();
    // use /Murugan18 for Home (no trailing segment), otherwise /Murugan18/Section
    const newPath = title === 'Home' ? `/Murugan18` : `/Murugan18/${title}`;
    if (history && history.pushState) {
      history.pushState(null, '', newPath);
    } else {
      // fallback to hash if history API unsupported
      window.location.hash = `#${id}`;
    }
  } catch (e) {
    // ignore
  }
};

const Navbar = () => {
  const [active, setActive] = useState('a1');
  const [userClicked, setUserClicked] = useState(false);

  useEffect(() => {
    const ids = navItems.map((i) => i.id);
    const handleScroll = () => {
      // if the user clicked a nav link, keep that active until another click
      if (userClicked) return;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.35) {
          current = id;
        }
      }
      setActive(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [userClicked]);

  return (
    <nav id="navbar">
      <h1 id="A2">MURUGAN M</h1>
      <div id="nav-links">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={scrollToId(item.id, setUserClicked, setActive)}
            className={active === item.id ? 'active' : ''}
            aria-current={active === item.id ? 'true' : 'false'}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;