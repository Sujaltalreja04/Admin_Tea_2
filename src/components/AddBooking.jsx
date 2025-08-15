import React, { useState, useEffect } from 'react';

const AddBooking = ({ onSave, onCancel, experts = [], users = [] }) => {
  const [formData, setFormData] = useState({
    userName: '',
    userEmail: '',
    expertName: '',
    date: '',
    time: '',
    duration: 1,
    amount: '',
    status: 'pending',
    notes: '',
    userImage: null,
    userImageUrl: '',
    expertImage: null,
    expertImageUrl: ''
  });

  const [userImagePreview, setUserImagePreview] = useState(null);
  const [expertImagePreview, setExpertImagePreview] = useState(null);
  const [useUserImageUrl, setUseUserImageUrl] = useState(false);
  const [useExpertImageUrl, setUseExpertImageUrl] = useState(false);

  // Auto-fill user email when user name is selected
  useEffect(() => {
    if (formData.userName) {
      const selectedUser = users.find(user => user.name === formData.userName);
      if (selectedUser) {
        setFormData(prev => ({
          ...prev,
          userEmail: selectedUser.email,
          userImageUrl: selectedUser.imageUrl || ''
        }));
        setUserImagePreview(selectedUser.imageUrl || null);
      }
    }
  }, [formData.userName, users]);

  // Auto-calculate amount when expert and duration change
  useEffect(() => {
    if (formData.expertName && formData.duration) {
      const selectedExpert = experts.find(expert => expert.name === formData.expertName);
      if (selectedExpert && selectedExpert.rate) {
        const calculatedAmount = (selectedExpert.rate * formData.duration).toFixed(2);
        setFormData(prev => ({
          ...prev,
          amount: calculatedAmount
        }));
      }
    }
  }, [formData.expertName, formData.duration, experts]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleUserImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        userImage: file,
        userImageUrl: ''
      }));
      
      const reader = new FileReader();
      reader.onload = () => {
        setUserImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUserImageUrlChange = (e) => {
    const url = e.target.value;
    setFormData(prev => ({
      ...prev,
      userImageUrl: url,
      userImage: null
    }));
    
    if (url) {
      setUserImagePreview(url);
    } else {
      setUserImagePreview(null);
    }
  };

  const handleExpertImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        expertImage: file,
        expertImageUrl: ''
      }));
      
      const reader = new FileReader();
      reader.onload = () => {
        setExpertImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleExpertImageUrlChange = (e) => {
    const url = e.target.value;
    setFormData(prev => ({
      ...prev,
      expertImageUrl: url,
      expertImage: null
    }));
    
    if (url) {
      setExpertImagePreview(url);
    } else {
      setExpertImagePreview(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newBooking = {
      ...formData,
      id: Date.now().toString(),
      bookingDate: new Date().toLocaleDateString(),
      userImageUrl: userImagePreview || formData.userImageUrl,
      expertImageUrl: expertImagePreview || formData.expertImageUrl
    };
    onSave(newBooking);
  };

  return (
    <div className="add-booking-page">
      <div className="page-header">
        <h2>Create New Booking</h2>
        <p>Schedule a consultation session between a user and expert</p>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-section">
            <h3>User Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label>User Name *</label>
                <select 
                  name="userName" 
                  value={formData.userName} 
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a user</option>
                  {users.map(user => (
                    <option key={user.id} value={user.name}>
                      {user.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>User Email *</label>
                <input
                  type="email"
                  name="userEmail"
                  value={formData.userEmail}
                  onChange={handleChange}
                  required
                  placeholder="User email will auto-fill"
                  readOnly
                />
              </div>
            </div>
            <div className="form-group">
              <label>User Profile Image</label>
              <div className="image-upload-container">
                <div className="image-upload-tabs">
                  <button
                    type="button"
                    className={`tab-btn ${!useUserImageUrl ? 'active' : ''}`}
                    onClick={() => setUseUserImageUrl(false)}
                  >
                    Upload File
                  </button>
                  <button
                    type="button"
                    className={`tab-btn ${useUserImageUrl ? 'active' : ''}`}
                    onClick={() => setUseUserImageUrl(true)}
                  >
                    Image URL
                  </button>
                </div>
                
                {!useUserImageUrl ? (
                  <>
                    <input
                      type="file"
                      name="userImage"
                      onChange={handleUserImageChange}
                      accept="image/*"
                      className="image-input"
                      id="user-image-upload"
                    />
                    <label htmlFor="user-image-upload" className="image-upload-label">
                      {userImagePreview ? (
                        <div className="image-preview">
                          <img src={userImagePreview} alt="User Preview" />
                          <span className="change-image">Change Image</span>
                        </div>
                      ) : (
                        <div className="upload-placeholder">
                          <span className="upload-icon">👤</span>
                          <span>Click to upload user image</span>
                        </div>
                      )}
                    </label>
                  </>
                ) : (
                  <div className="url-input-container">
                    <input
                      type="url"
                      name="userImageUrl"
                      value={formData.userImageUrl}
                      onChange={handleUserImageUrlChange}
                      placeholder="Enter user image URL"
                      className="url-input"
                    />
                    {userImagePreview && (
                      <div className="url-preview">
                        <img src={userImagePreview} alt="User Preview" />
                        <span className="url-status">✓ Valid URL</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Expert Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Expert Name *</label>
                <select 
                  name="expertName" 
                  value={formData.expertName} 
                  onChange={handleChange}
                  required
                >
                  <option value="">Select an expert</option>
                  {experts.map(expert => (
                    <option key={expert.id} value={expert.name}>
                      {expert.name} - ${expert.rate}/hr
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Expert Profile Image</label>
                <div className="image-upload-container">
                  <div className="image-upload-tabs">
                    <button
                      type="button"
                      className={`tab-btn ${!useExpertImageUrl ? 'active' : ''}`}
                      onClick={() => setUseExpertImageUrl(false)}
                    >
                      Upload File
                    </button>
                    <button
                      type="button"
                      className={`tab-btn ${useExpertImageUrl ? 'active' : ''}`}
                      onClick={() => setUseExpertImageUrl(true)}
                    >
                      Image URL
                    </button>
                  </div>
                  
                  {!useExpertImageUrl ? (
                    <>
                      <input
                        type="file"
                        name="expertImage"
                        onChange={handleExpertImageChange}
                        accept="image/*"
                        className="image-input"
                        id="expert-image-upload"
                      />
                      <label htmlFor="expert-image-upload" className="image-upload-label">
                        {expertImagePreview ? (
                          <div className="image-preview">
                            <img src={expertImagePreview} alt="Expert Preview" />
                            <span className="change-image">Change Image</span>
                          </div>
                        ) : (
                          <div className="upload-placeholder">
                            <span className="upload-icon">👨‍🏫</span>
                            <span>Click to upload expert image</span>
                          </div>
                        )}
                      </label>
                    </>
                  ) : (
                    <div className="url-input-container">
                      <input
                        type="url"
                        name="expertImageUrl"
                        value={formData.expertImageUrl}
                        onChange={handleExpertImageUrlChange}
                        placeholder="Enter expert image URL"
                        className="url-input"
                      />
                      {expertImagePreview && (
                        <div className="url-preview">
                          <img src={expertImagePreview} alt="Expert Preview" />
                          <span className="url-status">✓ Valid URL</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Session Details</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div className="form-group">
                <label>Time *</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Duration (hours) *</label>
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
                <label>Amount ($) *</label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  required
                  placeholder="Auto-calculated based on expert rate"
                  readOnly
                />
              </div>
            </div>
            <div className="form-row">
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
                  placeholder="Any special requirements or notes for this session..."
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Create Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBooking;
