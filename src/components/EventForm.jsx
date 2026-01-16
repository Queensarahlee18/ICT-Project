/**
 * EventForm Component
 * Handles adding new events and editing existing events
 */

import React, { useState } from 'react';
import { eventCategories } from '../data/initialEvents';

const EventForm = ({ event, onSave, onCancel }) => {
  // Initialize form data with existing event or empty values
  const [formData, setFormData] = useState(event || {
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    category: 'Conference'
  });

  /**
   * Handle input field changes
   * @param {Event} e - Change event from input field
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: value 
    }));
  };

  /**
   * Handle form submission with validation
   */
  const handleSubmit = () => {
    // Validate all required fields are filled
    if (!formData.title || !formData.description || !formData.date || 
        !formData.time || !formData.location || !formData.category) {
      alert('Please fill in all required fields');
      return;
    }
    
    // Call parent save handler
    onSave(formData);
  };

  return (
    <div className="card shadow mb-4">
      {/* Form header */}
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">
          {event?.id ? 'Edit Event' : 'Add New Event'}
        </h5>
      </div>
      
      <div className="card-body">
        {/* Title Input */}
        <div className="mb-3">
          <label className="form-label">Event Title *</label>
          <input
            type="text"
            className="form-control"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter event title"
          />
        </div>

        {/* Description Input */}
        <div className="mb-3">
          <label className="form-label">Description *</label>
          <textarea
            className="form-control"
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter event description"
          />
        </div>

        {/* Date and Time Row */}
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Date *</label>
            <input
              type="date"
              className="form-control"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Time *</label>
            <input
              type="time"
              className="form-control"
              name="time"
              value={formData.time}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Location Input */}
        <div className="mb-3">
          <label className="form-label">Location *</label>
          <input
            type="text"
            className="form-control"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Enter event location"
          />
        </div>

        {/* Category Select Dropdown */}
        <div className="mb-3">
          <label className="form-label">Category *</label>
          <select
            className="form-select"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            {eventCategories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Action Buttons */}
        <div className="d-flex gap-2">
          <button 
            className="btn btn-primary"
            onClick={handleSubmit}
          >
            {event?.id ? 'Update Event' : 'Add Event'}
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventForm;