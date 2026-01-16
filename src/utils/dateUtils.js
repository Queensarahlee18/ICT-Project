/**
 * Utility functions for date formatting and manipulation
 */

/**
 * Formats date to readable string
 * @param {string} dateString - ISO date string (YYYY-MM-DD)
 * @returns {string} Formatted date (e.g., "March 15, 2025")
 */
export const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

/**
 * Checks if event date is in the past
 * @param {string} dateString - ISO date string (YYYY-MM-DD)
 * @returns {boolean} True if date is before today
 */
export const isPastEvent = (dateString) => {
  const eventDate = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Reset time to midnight for accurate comparison
  return eventDate < today;
};

/**
 * Sorts events by date in ascending order
 * @param {Array} events - Array of event objects
 * @returns {Array} Sorted array of events
 */
export const sortEventsByDate = (events, descending = false) => {
  return [...events].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return descending ? dateB - dateA : dateA - dateB;
  });
};