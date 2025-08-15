import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import DashboardHome from './DashboardHome';
import ExpertManagement from './ExpertManagement';
import AddExpert from './AddExpert';
import UserManagement from './UserManagement';
import AddUser from './AddUser';
import BookingManagement from './BookingManagement';
import AddBooking from './AddBooking';
import Analytics from './Analytics';

const Dashboard = ({ onLogout, darkMode, toggleDarkMode }) => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [experts, setExperts] = useState([]);
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardHome />;
      case 'experts':
        return <ExpertManagement 
          experts={experts} 
          setExperts={setExperts}
          onNavigateToAdd={() => setActiveSection('add-expert')} 
        />;
      case 'add-expert':
        return <AddExpert 
          onSave={(newExpert) => {
            setExperts([...experts, newExpert]);
            setActiveSection('experts');
          }}
          onCancel={() => setActiveSection('experts')}
        />;
      case 'users':
        return <UserManagement 
          users={users} 
          setUsers={setUsers}
          onNavigateToAdd={() => setActiveSection('add-user')} 
        />;
      case 'add-user':
        return <AddUser 
          onSave={(newUser) => {
            setUsers([...users, newUser]);
            setActiveSection('users');
          }}
          onCancel={() => setActiveSection('users')}
        />;
      case 'bookings':
        return <BookingManagement 
          bookings={bookings} 
          setBookings={setBookings}
          onNavigateToAdd={() => setActiveSection('add-booking')} 
        />;
      case 'add-booking':
        return <AddBooking 
          onSave={(newBooking) => {
            setBookings([...bookings, newBooking]);
            setActiveSection('bookings');
          }}
          onCancel={() => setActiveSection('bookings')}
          experts={experts}
          users={users}
        />;
      case 'analytics':
        return <Analytics />;
      default:
        return <DashboardHome />;
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="dashboard-container">
      <Sidebar 
        activeSection={activeSection} 
        onSectionChange={setActiveSection}
        isOpen={sidebarOpen}
      />
      
      <div className={`main-content ${!sidebarOpen ? 'full-width' : ''}`}>
        <Header 
          onLogout={onLogout}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          onToggleSidebar={toggleSidebar}
        />
        
        <div className="content-area">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;