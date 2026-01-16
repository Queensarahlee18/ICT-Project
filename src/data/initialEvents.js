/**
 * Initial sample events data
 * This file contains the 3 pre-loaded events for the application
 */

export const initialEvents = [
  {
    id: 1,
    title: 'Tech Conference 2025',
    description: 'Annual technology conference featuring the latest innovations in AI and software development.',
    date: '2025-03-15',
    time: '09:00',
    location: 'Silicon Valley Convention Center',
    category: 'Conference'
  },
  {
    id: 2,
    title: 'Web Development Workshop',
    description: 'Hands-on workshop covering modern web development practices with React and Node.js.',
    date: '2025-02-20',
    time: '14:00',
    location: 'Tech Hub Downtown',
    category: 'Workshop'
  },
  {
    id: 3,
    title: 'Networking Mixer',
    description: 'Connect with professionals from various industries in a casual setting.',
    date: '2024-12-10',
    time: '18:00',
    location: 'Rooftop Lounge',
    category: 'Networking'
  }
];

/**
 * Available event categories
 */
export const eventCategories = [
  'Conference',
  'Workshop',
  'Seminar',
  'Networking',
  'Social'
];