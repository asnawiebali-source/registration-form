import React, { useState } from 'react';
import './NavigationBar.css';

function NavigationBar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <a className="nav-brand" href="#">
           Registration App
        </a>
        
        
        <button 
          className={`nav-toggle ${isOpen ? 'active' : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          <span className="hamburger"></span>
          <span className="hamburger"></span>
          <span className="hamburger"></span>
        </button>

       
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            <li><a href="#" className="nav-link " onClick={closeMenu}> Home</a></li>
            <li><a href="#" className="nav-link" onClick={closeMenu}> About Us</a></li>
            <li><a href="#" className="nav-link register active" onClick={closeMenu}> Register</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavigationBar;