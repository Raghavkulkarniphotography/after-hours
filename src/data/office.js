// Office layout data shared by the 3D scene, the story data and the explore mode.
// Coordinates are metres. Floor spans x -12..12, z -8..8. A character with rotation r faces (sin r, cos r).
const PI = Math.PI;

export const MARKS = {
  // CEO cabin (north-west)
  ceoDesk: { pos: [-8, 0, -6.5], rot: 0 },
  guestChair: { pos: [-8, 0, -3.7], rot: PI },
  ishaStandFront: { pos: [-8, 0, -2.85], rot: PI },
  nadiaCabin: { pos: [-6.5, 0, -4.3], rot: -PI / 2 - 0.35 },
  corridorWait: { pos: [-7.5, 0, 0.6], rot: PI / 2 },
  // Workstations (south-centre)
  nadiaDesk: { pos: [-3.5, 0, 4.95], rot: PI },
  ishaDesk: { pos: [-0.5, 0, 4.95], rot: PI },
};

// Explore mode locations: where the CEO stands, plus the door and corridor points used to route him around walls.
export const LOCATIONS = [
  { id: 'reception', name: 'Reception', pos: [-9, 0, 3.4], rot: 0, door: [-9, 0, 1.5], hall: [-9, 0, 0], pose: 'stand' },
  { id: 'cabin', name: 'CEO cabin', pos: [-8, 0, -6.5], rot: 0, door: [-7.5, 0, -1.5], hall: [-7.5, 0, 0], pose: 'sit' },
  { id: 'nadiaDesk', name: "Nadia's workstation", pos: [-3.5, 0, 2.9], rot: 0, door: [-2.2, 0, 1.5], hall: [-2.2, 0, 0], pose: 'stand' },
  { id: 'ishaDesk', name: "Isha's workstation", pos: [-0.5, 0, 2.9], rot: 0, door: [-2.2, 0, 1.5], hall: [-2.2, 0, 0], pose: 'stand' },
  { id: 'meeting', name: 'Meeting room', pos: [1, 0, -7.0], rot: 0, door: [1, 0, -1.5], hall: [1, 0, 0], pose: 'sit' },
  { id: 'lounge', name: 'Lounge', pos: [8.5, 0, -4.4], rot: -PI / 2, door: [8.5, 0, -1.5], hall: [8.5, 0, 0], pose: 'stand' },
  { id: 'pantry', name: 'Pantry', pos: [7, 0, 3.3], rot: PI, door: [7, 0, 1.5], hall: [7, 0, 0], pose: 'stand' },
  { id: 'corridor', name: 'Corridor', pos: [0, 0, 0], rot: PI / 2, door: [0, 0, 0], hall: [0, 0, 0], pose: 'stand' },
];

// Static camera shots: pos, look, fov.
export const SHOTS = {
  establish: { pos: [0, 17, 15], look: [0, 0, 0.5], fov: 40 },
  officeWide: { pos: [-11.2, 2.3, 0], look: [4, 1.3, 0], fov: 58 },
  'wide:cabin': { pos: [-11.5, 2.7, -2.1], look: [-7.4, 1.0, -5.2], fov: 62 },
  'wide:desks': { pos: [-5.6, 2.6, 7.5], look: [-2, 1, 3.6], fov: 60 },
  'loc:reception': { pos: [-11.5, 2.7, 2.1], look: [-8.8, 1.0, 5.4], fov: 62 },
  'loc:cabin': { pos: [-11.5, 2.7, -2.1], look: [-7.4, 1.0, -5.2], fov: 62 },
  'loc:nadiaDesk': { pos: [-5.6, 2.6, 7.5], look: [-2, 1, 3.6], fov: 60 },
  'loc:ishaDesk': { pos: [-5.6, 2.6, 7.5], look: [-2, 1, 3.6], fov: 60 },
  'loc:meeting': { pos: [4.5, 2.8, -2.0], look: [0.5, 1.0, -5.4], fov: 62 },
  'loc:lounge': { pos: [11.5, 2.8, -2.0], look: [8, 1.0, -5.4], fov: 62 },
  'loc:pantry': { pos: [11.5, 2.8, 2.0], look: [6.8, 1.0, 5.3], fov: 62 },
  'loc:corridor': { pos: [-11.2, 2.3, 0], look: [4, 1.3, 0], fov: 58 },
};

export const DOOR_GAPS_NORTH = [[-8.3, -6.7], [0.2, 1.8], [7.7, 9.3]];
