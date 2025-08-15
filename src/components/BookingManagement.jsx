import React, { useState, useEffect } from 'react';
import Modal from './Modal';

const BookingManagement = ({ onNavigateToAdd }) => {
  const [bookings, setBookings] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);

  useEffect(() => {
    const savedBookings = localStorage.getItem('bookings');
    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('bookings', JSON.stringify(bookings));
  }, [bookings]);

  const handleAddBooking = () => {
    onNavigateToAdd();
  };

  const handleEditBooking = (booking) => {
    setEditingBooking(booking);
    setShowModal(true);
  };

  const handleSaveBooking = (bookingData) => {
    if (editingBooking) {
      setBookings(bookings.map(booking =>
        booking.id === editingBooking.id
          ? { ...bookingData, id: editingBooking.id }
          : booking
      ));
    } else {
      const newBooking = {
        ...bookingData,
        id: Date.now().toString(),
        bookingDate: new Date().toLocaleDateString()
      };
      setBookings([...bookings, newBooking]);
    }
    setShowModal(false);
  };

  const handleDeleteBooking = (id) => {
    setBookings(bookings.filter(booking => booking.id !== id));
  };

  return (
    <div className="booking-management">
      <div className="section-header">
        <h2>Booking Management</h2>
        <button className="btn btn-primary" onClick={handleAddBooking}>
          Add Booking
        </button>
      </div>

      <div className="bookings-table">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Expert</th>
              <th>Date</th>
              <th>Time</th>
              <th>Duration</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td>
                  <div className="booking-user">
                    {booking.userImageUrl ? (
                      <img 
                        src={booking.userImageUrl} 
                        alt={booking.userName} 
                        className="booking-image"
                      />
                    ) : (
                      <div className="booking-placeholder">👤</div>
                    )}
                    <span>{booking.userName}</span>
                  </div>
                </td>
                <td>
                  <div className="booking-expert">
                    {booking.expertImageUrl ? (
                      <img 
                        src={booking.expertImageUrl} 
                        alt={booking.expertName} 
                        className="booking-image"
                      />
                    ) : (
                      <div className="booking-placeholder">👨‍🏫</div>
                    )}
                    <span>{booking.expertName}</span>
                  </div>
                </td>
                <td>{booking.date}</td>
                <td>{booking.time}</td>
                <td>{booking.duration} hr</td>
                <td>${booking.amount}</td>
                <td>
                  <span className={`status ${booking.status}`}>
                    {booking.status}
                  </span>
                </td>
                <td>
                  <button 
                    className="btn btn-small btn-secondary"
                    onClick={() => handleEditBooking(booking)}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn btn-small btn-danger"
                    onClick={() => handleDeleteBooking(booking.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <BookingModal
          booking={editingBooking}
          onSave={handleSaveBooking}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

const BookingModal = ({ booking, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    userName: booking?.userName || '',
    userEmail: booking?.userEmail || '',
    expertName: booking?.expertName || '',
    date: booking?.date || '',
    time: booking?.time || '',
    duration: booking?.duration || 1,
    amount: booking?.amount || '',
    status: booking?.status || 'pending',
    notes: booking?.notes || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <Modal onClose={onClose}>
      <div className="modal-content">
        <h3>{booking ? 'Edit Booking' : 'Add New Booking'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>User Name</label>
            <input
              type="text"
              name="userName"
              value={formData.userName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>User Email</label>
            <input
              type="email"
              name="userEmail"
              value={formData.userEmail}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Expert Name</label>
            <input
              type="text"
              name="expertName"
              value={formData.expertName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Time</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Duration (hours)</label>
            <input
              type="number"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              min="0.5"
              step="0.5"
              required
            />
          </div>
          <div className="form-group">
            <label>Amount ($)</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              min="0"
              step="0.01"
              required
            />
          </div>
          <div className="form-group">
            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div className="form-group">
            <label>Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {booking ? 'Update' : 'Add'} Booking
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default BookingManagement;
