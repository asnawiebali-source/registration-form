import React, { useState } from 'react';
import './NavigationBar.css';

function NavigationBar({ studentCount }) {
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
           Student Directory
        </a>
      </div>
    </nav>
  );
}

export default NavigationBar;