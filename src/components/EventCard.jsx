/**
 * EventCard Component
 * Displays individual event information with edit and delete actions
 */

import React from 'react';
import { Calendar, Edit2, Trash2, Clock, Tag } from 'lucide-react';
import { formatDate, isPastEvent } from '../utils/dateUtils';

const EventCard = ({ event, onEdit, onDelete }) => {
  // Check if event is in the past
  const past = isPastEvent(event.date);
  
  return (
    <div className={`card shadow-sm mb-3 ${past ? 'border-secondary' : 'border-primary'}`}>
      <div className="card-body">
        {/* Header with title and action buttons */}
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title mb-0">{event.title}</h5>
          
          {/* Edit and Delete buttons */}
          <div className="btn-group btn-group-sm">
            <button 
              className="btn btn-outline-primary"
              onClick={() => onEdit(event)}
              title="Edit Event"
              aria-label="Edit event"
            >
              <Edit2 size={16} />
            </button>
            <button 
              className="btn btn-outline-danger"
              onClick={() => onDelete(event.id)}
              title="Delete Event"
              aria-label="Delete event"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
        
        {/* Event description */}
        <p className="card-text text-muted mb-2">{event.description}</p>
        
        {/* Date and time information */}
        <div className="d-flex align-items-center text-muted small mb-2">
          <Calendar size={14} className="me-1" />
          <span>{formatDate(event.date)}</span>
          <Clock size={14} className="ms-3 me-1" />
          <span>{event.time}</span>
        </div>
        
        {/* Category tag/badge */}
        <div className="d-flex align-items-center mb-2">
          <Tag size={14} className="me-1 text-muted" />
          <span className={`badge ${past ? 'bg-secondary' : 'bg-primary'}`}>
            {event.category}
          </span>
        </div>
        
        {/* Location information */}
        <small className="text-muted">📍 {event.location}</small>
      </div>
    </div>
  );
};

export default EventCard;