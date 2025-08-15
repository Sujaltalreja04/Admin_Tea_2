import React, { useState, useEffect } from 'react';
import Modal from './Modal';

const ExpertManagement = ({ onNavigateToAdd }) => {
  const [experts, setExperts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingExpert, setEditingExpert] = useState(null);

  useEffect(() => {
    const savedExperts = localStorage.getItem('experts');
    if (savedExperts) {
      setExperts(JSON.parse(savedExperts));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('experts', JSON.stringify(experts));
  }, [experts]);

  const handleAddExpert = () => {
    onNavigateToAdd();
  };

  const handleEditExpert = (expert) => {
    setEditingExpert(expert);
    setShowModal(true);
  };

  const handleSaveExpert = (expertData) => {
    if (editingExpert) {
      setExperts(experts.map(expert =>
        expert.id === editingExpert.id
          ? { ...expertData, id: editingExpert.id }
          : expert
      ));
    } else {
      const newExpert = {
        ...expertData,
        id: Date.now().toString(),
        joinDate: new Date().toLocaleDateString()
      };
      setExperts([...experts, newExpert]);
    }
    setShowModal(false);
  };

  const handleDeleteExpert = (id) => {
    setExperts(experts.filter(expert => expert.id !== id));
  };

  return (
    <div className="expert-management">
      <div className="section-header">
        <h2>Expert Management</h2>
        <button className="btn btn-primary" onClick={handleAddExpert}>
          Add Expert
        </button>
      </div>

      <div className="experts-table">
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Specialization</th>
              <th>Experience</th>
              <th>Rate</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {experts.map((expert) => (
              <tr key={expert.id}>
                <td>
                  {expert.imageUrl ? (
                    <img 
                      src={expert.imageUrl} 
                      alt={expert.name} 
                      className="expert-image"
                    />
                  ) : (
                    <div className="expert-placeholder">👨‍🏫</div>
                  )}
                </td>
                <td>{expert.name}</td>
                <td>{expert.specialization}</td>
                <td>{expert.experience} years</td>
                <td>${expert.rate}/hr</td>
                <td>
                  <span className={`status ${expert.status}`}>
                    {expert.status}
                  </span>
                </td>
                <td>
                  <button 
                    className="btn btn-small btn-secondary"
                    onClick={() => handleEditExpert(expert)}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn btn-small btn-danger"
                    onClick={() => handleDeleteExpert(expert.id)}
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
        <ExpertModal
          expert={editingExpert}
          onSave={handleSaveExpert}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

const ExpertModal = ({ expert, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    name: expert?.name || '',
    specialization: expert?.specialization || '',
    experience: expert?.experience || '',
    rate: expert?.rate || '',
    status: expert?.status || 'active',
    email: expert?.email || '',
    phone: expert?.phone || ''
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
        <h3>{expert ? 'Edit Expert' : 'Add New Expert'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Specialization</label>
            <input
              type="text"
              name="specialization"
              value={formData.specialization}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Experience (years)</label>
            <input
              type="number"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Rate ($/hr)</label>
            <input
              type="number"
              name="rate"
              value={formData.rate}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
            </select>
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {expert ? 'Update' : 'Add'} Expert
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

export default ExpertManagement;
