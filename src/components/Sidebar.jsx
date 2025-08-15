import React from 'react';

const Sidebar = ({ activeSection, onSectionChange, isOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
    { id: 'experts', label: 'Expert Management', icon: '👨‍🏫' },
    { id: 'users', label: 'User Management', icon: '👥' },
    { id: 'bookings', label: 'Booking Management', icon: '📅' },
    { id: 'analytics', label: 'Analytics', icon: '📊' }
  ];

  return (
    <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <h2>Tea Consultation</h2>
        <p>Admin Panel</p>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => onSectionChange(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;

