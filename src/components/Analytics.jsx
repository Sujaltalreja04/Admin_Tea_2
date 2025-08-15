import React from 'react';

const Analytics = () => {
  const stats = [
    { title: 'Total Revenue', value: '$45,230', change: '+12.5%', trend: 'up' },
    { title: 'Total Bookings', value: '2,847', change: '+8.2%', trend: 'up' },
    { title: 'Active Users', value: '1,234', change: '+15.3%', trend: 'up' },
    { title: 'Conversion Rate', value: '3.24%', change: '-0.8%', trend: 'down' }
  ];

  const chartData = {
    revenue: [12, 19, 3, 5, 2, 3, 15, 8, 12, 19, 3, 5],
    bookings: [8, 15, 12, 8, 15, 12, 8, 15, 12, 8, 15, 12],
    users: [5, 12, 8, 15, 12, 8, 15, 12, 8, 15, 12, 8]
  };

  return (
    <div className="analytics">
      <div className="section-header">
        <h2>Analytics Dashboard</h2>
        <div className="date-filter">
          <select defaultValue="last30">
            <option value="last7">Last 7 days</option>
            <option value="last30">Last 30 days</option>
            <option value="last90">Last 90 days</option>
            <option value="lastYear">Last year</option>
          </select>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-header">
              <h3>{stat.title}</h3>
              <span className={`trend ${stat.trend}`}>
                {stat.trend === 'up' ? '↗' : '↘'} {stat.change}
              </span>
            </div>
            <div className="stat-value">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="charts-section">
        <div className="chart-container">
          <h3>Revenue Trend</h3>
          <div className="chart-placeholder">
            <div className="chart-bars">
              {chartData.revenue.map((value, index) => (
                <div 
                  key={index} 
                  className="chart-bar" 
                  style={{ height: `${value * 2}px` }}
                ></div>
              ))}
            </div>
            <div className="chart-labels">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month, index) => (
                <span key={index}>{month}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="chart-container">
          <h3>Booking Trends</h3>
          <div className="chart-placeholder">
            <div className="chart-bars">
              {chartData.bookings.map((value, index) => (
                <div 
                  key={index} 
                  className="chart-bar" 
                  style={{ height: `${value * 2}px` }}
                ></div>
              ))}
            </div>
            <div className="chart-labels">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month, index) => (
                <span key={index}>{month}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="insights-section">
        <h3>Key Insights</h3>
        <div className="insights-grid">
          <div className="insight-card">
            <h4>Peak Booking Times</h4>
            <p>Most bookings occur between 2 PM - 6 PM on weekdays</p>
          </div>
          <div className="insight-card">
            <h4>Popular Specializations</h4>
            <p>Tea brewing techniques and history are most requested</p>
          </div>
          <div className="insight-card">
            <h4>User Engagement</h4>
            <p>Users spend an average of 45 minutes per session</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
