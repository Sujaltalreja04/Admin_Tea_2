import React, { useState } from 'react';

const AddUser = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    status: 'active',
    preferences: '',
    address: '',
    dateOfBirth: '',
    bio: '',
    image: null,
    imageUrl: ''
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [useImageUrl, setUseImageUrl] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({
        ...formData,
        image: file,
        imageUrl: ''
      });
      
      // Create preview
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrlChange = (e) => {
    const url = e.target.value;
    setFormData({
      ...formData,
      imageUrl: url,
      image: null
    });
    
    if (url) {
      setImagePreview(url);
    } else {
      setImagePreview(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newUser = {
      ...formData,
      id: Date.now().toString(),
      joinDate: new Date().toLocaleDateString(),
      imageUrl: imagePreview || formData.imageUrl
    };
    onSave(newUser);
  };

  return (
    <div className="add-user-page">
      <div className="page-header">
        <h2>Add New User</h2>
        <p>Fill in the user's details to add them to the system</p>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="user-form">
          <div className="form-section">
            <h3>Personal Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter full name"
                />
              </div>
              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter email address"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="Enter phone number"
                />
              </div>
              <div className="form-group">
                <label>Date of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Status</label>
                <select name="status" value={formData.status} onChange={handleChange}>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
              <div className="form-group">
                <label>Profile Image</label>
                <div className="image-upload-container">
                  <div className="image-upload-tabs">
                    <button
                      type="button"
                      className={`tab-btn ${!useImageUrl ? 'active' : ''}`}
                      onClick={() => setUseImageUrl(false)}
                    >
                      Upload File
                    </button>
                    <button
                      type="button"
                      className={`tab-btn ${useImageUrl ? 'active' : ''}`}
                      onClick={() => setUseImageUrl(true)}
                    >
                      Image URL
                    </button>
                  </div>
                  
                  {!useImageUrl ? (
                    <>
                      <input
                        type="file"
                        name="image"
                        onChange={handleImageChange}
                        accept="image/*"
                        className="image-input"
                        id="image-upload"
                      />
                      <label htmlFor="image-upload" className="image-upload-label">
                        {imagePreview ? (
                          <div className="image-preview">
                            <img src={imagePreview} alt="Preview" />
                            <span className="change-image">Change Image</span>
                          </div>
                        ) : (
                          <div className="upload-placeholder">
                            <span className="upload-icon">👤</span>
                            <span>Click to upload image</span>
                          </div>
                        )}
                      </label>
                    </>
                  ) : (
                    <div className="url-input-container">
                      <input
                        type="url"
                        name="imageUrl"
                        value={formData.imageUrl}
                        onChange={handleImageUrlChange}
                        placeholder="Enter image URL (e.g., https://example.com/image.jpg)"
                        className="url-input"
                      />
                      {imagePreview && (
                        <div className="url-preview">
                          <img src={imagePreview} alt="Preview" />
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
            <h3>Additional Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Address</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Enter full address"
                />
              </div>
              <div className="form-group">
                <label>Preferences</label>
                <textarea
                  name="preferences"
                  value={formData.preferences}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Enter user preferences, interests, etc."
                />
              </div>
            </div>
            <div className="form-group">
              <label>Bio/Description</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows="4"
                placeholder="Tell us about the user's background, interests, and what they're looking for..."
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUser;
