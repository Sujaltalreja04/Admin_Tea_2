import React from 'react';

const Header = ({ onToggleSidebar, onLogout, darkMode, toggleDarkMode }) => {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-btn" onClick={onToggleSidebar}>
          ☰
        </button>
        <h1>Tea Consultation Admin</h1>
      </div>
      
      <div className="header-right">
        <button className="theme-btn" onClick={toggleDarkMode}>
          {darkMode ? '☀️' : '🌙'}
        </button>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;

