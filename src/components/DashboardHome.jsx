import React from 'react';

const DashboardHome = () => {
  const stats = [
    { title: 'Total Experts', value: '12', icon: '👨‍🏫', color: '#6366f1' },
    { title: 'Active Users', value: '156', icon: '👥', color: '#22c55e' },
    { title: 'Total Bookings', value: '89', icon: '📅', color: '#f59e0b' },
    { title: 'Revenue', value: '$12,450', icon: '💰', color: '#ef4444' }
  ];

  const recentBookings = [
    { id: 1, user: 'John Smith', expert: 'Sarah Chen', date: '2024-01-25', status: 'confirmed' },
    { id: 2, user: 'Lisa Johnson', expert: 'Michael Rodriguez', date: '2024-01-26', status: 'pending' },
    { id: 3, user: 'David Wilson', expert: 'Emma Thompson', date: '2024-01-27', status: 'completed' }
  ];

  return (
    <div className="dashboard-home">
              <h2>Welcome to Tea Consultation Admin Dashboard</h2>
      
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: stat.color + '20' }}>
              {stat.icon}
            </div>
            <div className="stat-content">
              <h3>{stat.value}</h3>
              <p>{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content">
        <div className="recent-bookings">
          <h3>Recent Bookings</h3>
          <div className="bookings-list">
            {recentBookings.map((booking) => (
              <div key={booking.id} className="booking-item">
                <div className="booking-info">
                  <strong>{booking.user}</strong> → {booking.expert}
                </div>
                <div className="booking-meta">
                  <span className="booking-date">{booking.date}</span>
                  <span className={`booking-status ${booking.status}`}>
                    {booking.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="quick-actions">
          <h3>Quick Actions</h3>
          <div className="actions-grid">
            <button className="action-btn">
              ➕ Add Expert
            </button>
            <button className="action-btn">
              👥 Add User
            </button>
            <button className="action-btn">
              📅 Create Booking
            </button>
            <button className="action-btn">
              📊 View Analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;

