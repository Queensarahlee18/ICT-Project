/**
 * SearchBar Component
 * Provides search functionality to filter events
 */

import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="input-group mb-4 shadow-sm">
      {/* Search icon */}
      <span className="input-group-text bg-white">
        <Search size={20} className="text-muted" />
      </span>
      
      {/* Search input field */}
      <input
        type="text"
        className="form-control"
        placeholder="Search events by title, description, or location..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search events"
      />
    </div>
  );
};

export default SearchBar;