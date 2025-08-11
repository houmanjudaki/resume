'use client';
import { useEffect, useRef, useState } from 'react';

export default function FloatingMenu() {
  const [menuOpen, setMenuOpen] = useState(false);
  const htmlRef = useRef(null);
  const hamburgerRef = useRef(null);
  const navRef = useRef(null);
  const hideTimeoutRef = useRef(null);

  useEffect(() => {
    htmlRef.current = document.documentElement;
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlRef.current.setAttribute('data-theme', savedTheme);

    function handleClickOutside(e) {
      if (
        hamburgerRef.current &&
        navRef.current &&
        !hamburgerRef.current.contains(e.target) &&
        !navRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  useEffect(() => {
    return () => clearTimeout(hideTimeoutRef.current);
  }, []);

  const toggleTheme = () => {
    const current = htmlRef.current.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    htmlRef.current.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  };

  const showMenu = () => {
    clearTimeout(hideTimeoutRef.current);
    setMenuOpen(true);
  };
  const scheduleHide = () => {
    clearTimeout(hideTimeoutRef.current);
    hideTimeoutRef.current = setTimeout(() => setMenuOpen(false), 3000);
  };

  const handleNavLinkClick = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMenuOpen(false);
    }
  };

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('.resume-section'));
    const onScroll = () => {
      let current = '';
      sections.forEach(section => {
        if (window.pageYOffset >= section.offsetTop - 200) {
          current = section.id;
        }
      });
      const links = navRef.current?.querySelectorAll('.nav-link');
      links?.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="floating-menu">
      <div className="theme-toggle">
        <button id="themeToggle" className="theme-btn" onClick={toggleTheme}>
          <i className="fa fa-moon dark-icon"></i>
          <i className="fa fa-sun light-icon"></i>
        </button>
      </div>

      <div
        className="hamburger-toggle"
        ref={hamburgerRef}
        onMouseEnter={showMenu}
        onMouseLeave={scheduleHide}
      >
        <button
          id="hamburgerToggle"
          className="hamburger-btn"
          onClick={() => setMenuOpen(v => !v)}
        >
          <i className="fa fa-bars"></i>
        </button>

        <nav
          className={`nav-menu ${menuOpen ? 'show' : ''}`}
          id="navMenu"
          ref={navRef}
          onMouseEnter={showMenu}
          onMouseLeave={scheduleHide}
        >
          <div className="nav-header">
            <i className="fa fa-bars"></i>
            <span>Menu</span>
          </div>
          <ul className="nav-links">
            <li>
              <a href="#summary" className="nav-link" onClick={e => handleNavLinkClick(e, '#summary')}>
                <i className="fa fa-user-tie"></i>
                <span>Summary</span>
              </a>
            </li>
            <li>
              <a href="#experience" className="nav-link" onClick={e => handleNavLinkClick(e, '#experience')}>
                <i className="fa fa-briefcase"></i>
                <span>Experience</span>
              </a>
            </li>
            <li>
              <a href="#skills" className="nav-link" onClick={e => handleNavLinkClick(e, '#skills')}>
                <i className="fa fa-cogs"></i>
                <span>Skills</span>
              </a>
            </li>
            <li>
              <a href="#education" className="nav-link" onClick={e => handleNavLinkClick(e, '#education')}>
                <i className="fa fa-graduation-cap"></i>
                <span>Education</span>
              </a>
            </li>
            <li>
              <a href="#certifications" className="nav-link" onClick={e => handleNavLinkClick(e, '#certifications')}>
                <i className="fa fa-certificate"></i>
                <span>Certifications</span>
              </a>
            </li>
            <li>
              <a href="#languages" className="nav-link" onClick={e => handleNavLinkClick(e, '#languages')}>
                <i className="fa fa-language"></i>
                <span>Languages</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
