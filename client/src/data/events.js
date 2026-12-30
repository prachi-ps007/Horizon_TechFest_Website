export const EVENTS = [
  { id: 'technical', title: 'Technical Events', image: 'technical-events', blurb: 'Circuits, code and clever engineering.', items: ['Code Sprint', 'Circuit Quest', 'Paper Presentation'] },
  { id: 'hackathons', title: 'Hackathons', image: 'hackathons', blurb: 'Build something real before the clock runs out.', items: ['24-hour Build', 'AI Challenge', 'Web Jam'] },
  { id: 'gaming', title: 'Gaming', image: 'gaming', blurb: 'Squad up for the arena.', items: ['Valorant Cup', 'FIFA Knockout', 'Retro Arcade'] },
  { id: 'robotics', title: 'Robotics', image: 'robotics', blurb: 'Machines that race, fight and follow.', items: ['Line Follower', 'Robo Wars', 'Drone Race'] },
  { id: 'creative', title: 'Creative Arts', image: 'creative-arts', blurb: 'Paint, design and frame the universe.', items: ['Canvas Jam', 'Poster Design', 'Photography'] },
  { id: 'cultural', title: 'Cultural Events', image: 'cultural-events', blurb: 'Music, dance and theatre after dark.', items: ['Battle of Bands', 'Dance Face-off', 'Street Play'] },
]
export const asset = (p) => `${import.meta.env.BASE_URL}assets/${p}`