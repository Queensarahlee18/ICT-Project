/**
 * Main Application Component
 * Manages state and orchestrates all child components
 */

import React, { useState, useMemo } from 'react';
import { Calendar, Plus } from 'lucide-react';

// Component imports
import EventCard from './components/EventCard';
import EventForm from './components/EventForm';
import SearchBar from './components/SearchBar';

// Data and utility imports
import { initialEvents } from './data/initialEvents';
import { isPastEvent } from './utils/dateUtils';

const App = () => {
  // ========================================
  // STATE MANAGEMENT
  // ========================================
  
  // Main events array
  const [events, setEvents] = useState(initialEvents);
  
  // UI state for form visibility
  const [showForm, setShowForm] = useState(false);
  
  // Currently editing event (null if adding new)
  const [editingEvent, setEditingEvent] = useState(null);
  
  // Search term for filtering
  const [searchTerm, setSearchTerm] = useState('');

  // ========================================
  // COMPUTED VALUES
  // ========================================
  
  /**
   * Filter and categorize events based on search term and date
   * Uses useMemo for performance optimization
   */
  const { upcomingEvents, pastEvents } = useMemo(() => {
    // Filter events by search term
    const filtered = events.filter(event =>
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Separate into upcoming and past events
    const upcoming = filtered
      .filter(e => !isPastEvent(e.date))
      .sort((a, b) => new Date(a.date) - new Date(b.date));
    
    const past = filtered
      .filter(e => isPastEvent(e.date))
      .sort((a, b) => new Date(b.date) - new Date(a.date));

    return { upcomingEvents: upcoming, pastEvents: past };
  }, [events, searchTerm]);

  // ========================================
  // EVENT HANDLERS
  // ========================================

  /**
   * Save new or updated event
   * @param {Object} eventData - Event data from form
   */
  const handleSaveEvent = (eventData) => {
    if (editingEvent) {
      // Update existing event
      setEvents(events.map(e => 
        e.id === editingEvent.id ? { ...eventData, id: e.id } : e
      ));
    } else {
      // Add new event with unique timestamp ID
      const newEvent = { 
        ...eventData, 
        id: Date.now() 
      };
      setEvents([...events, newEvent]);
    }
    
    // Reset form state
    setShowForm(false);
    setEditingEvent(null);
  };

  /**
   * Delete event with confirmation
   * @param {number} id - Event ID to delete
   */
  const handleDeleteEvent = (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents(events.filter(e => e.id !== id));
    }
  };

  /**
   * Start editing an event
   * @param {Object} event - Event to edit
   */
  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setShowForm(true);
  };

  /**
   * Cancel form and reset state
   */
  const handleCancelForm = () => {
    setShowForm(false);
    setEditingEvent(null);
  };

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="container py-5">
      {/* Page Header */}
      <div className="text-center mb-5">
        <h1 className="display-4 mb-2">
          <Calendar className="me-2" size={48} />
          Event Management System
        </h1>
        <p className="text-muted">Organize and manage your events efficiently</p>
      </div>

      {/* Add Event Button (shown when form is hidden) */}
      {!showForm && (
        <div className="text-end mb-4">
          <button 
            className="btn btn-primary btn-lg"
            onClick={() => setShowForm(true)}
          >
            <Plus size={20} className="me-2" />
            Add New Event
          </button>
        </div>
      )}

      {/* Event Form (shown when adding/editing) */}
      {showForm && (
        <EventForm 
          event={editingEvent}
          onSave={handleSaveEvent}
          onCancel={handleCancelForm}
        />
      )}

      {/* Search Bar */}
      <SearchBar 
        searchTerm={searchTerm} 
        onSearchChange={setSearchTerm} 
      />

      {/* Upcoming Events Section */}
      <div className="mb-5">
        <h2 className="h3 mb-3 text-primary">
          📅 Upcoming Events ({upcomingEvents.length})
        </h2>
        {upcomingEvents.length > 0 ? (
          <div className="row">
            {upcomingEvents.map(event => (
              <div key={event.id} className="col-md-6 col-lg-4">
                <EventCard 
                  event={event}
                  onEdit={handleEditEvent}
                  onDelete={handleDeleteEvent}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="alert alert-info">
            {searchTerm 
              ? 'No upcoming events match your search.' 
              : 'No upcoming events found. Add a new event to get started!'}
          </div>
        )}
      </div>

      {/* Past Events Section */}
      <div>
        <h2 className="h3 mb-3 text-secondary">
          🕒 Past Events ({pastEvents.length})
        </h2>
        {pastEvents.length > 0 ? (
          <div className="row">
            {pastEvents.map(event => (
              <div key={event.id} className="col-md-6 col-lg-4">
                <EventCard 
                  event={event}
                  onEdit={handleEditEvent}
                  onDelete={handleDeleteEvent}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="alert alert-secondary">
            {searchTerm 
              ? 'No past events match your search.' 
              : 'No past events to display.'}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;