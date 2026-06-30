import React from 'react';
import './StyledButton.css';

function StyledButton({ 
  variant = 'primary', 
  children, 
  onClick, 
  type = 'button',
  className = '' 
}) {
  const variantClasses = {
    primary: 'btn-primary',
    outline: 'btn-outline'
  };

  const baseClass = 'styled-button';
  const variantClass = variantClasses[variant] || 'btn-primary';

  return (
    <button
      type={type}
      className={`${baseClass} ${variantClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default StyledButton;