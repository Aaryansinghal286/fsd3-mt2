import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const getLinkClass = ({ isActive }) =>
    isActive ? 'nav-link active' : 'nav-link';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 6.5C4 5.12 5.12 4 6.5 4H17.5C18.88 4 20 5.12 20 6.5V17.5C20 18.88 18.88 20 17.5 20H6.5C5.12 20 4 18.88 4 17.5V6.5Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M8 9H16M8 12.5H16M8 16H12.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <div className="brand-text">
            <span className="brand-title">CampusCare</span>
            <span className="brand-subtitle">Facility Complaint Portal</span>
          </div>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end className={getLinkClass} onClick={closeMenu}>
            Dashboard
          </NavLink>
          <NavLink to="/submit" className={getLinkClass} onClick={closeMenu}>
            Submit Complaint
          </NavLink>
          <NavLink
            to="/complaints"
            className={getLinkClass}
            onClick={closeMenu}
          >
            All Complaints
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
