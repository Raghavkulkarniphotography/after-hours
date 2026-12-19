// All wardrobe / appearance options. Pure data: add new items here and the studio picks them up.

export const SKIN_TONES = ['#f3d2b8', '#e8bf9c', '#d9a47a', '#c28a5e', '#a56d45', '#8a5636', '#6b3f26', '#4d2b1a'];
export const HAIR_COLORS = ['#0e0a08', '#241711', '#4a2e1c', '#6e4a2a', '#a77a3f', '#c9a46a', '#8c8c8c', '#d9d9d9', '#7a1f1f', '#3a2d52'];
export const EYE_COLORS = ['#3b2415', '#5a3a1e', '#2f5d7c', '#4a7a4a', '#6f6f6f', '#1b1b1b'];
export const LIP_COLORS = ['none', '#b5535a', '#8c2f3b', '#c98a85', '#6b2230'];
export const SHADOW_COLORS = ['none', '#6b5a5f', '#8a6a5a', '#4a4560', '#3d4a4f'];
export const BLUSH_COLORS = ['none', '#e39a95', '#cf7f7a'];
export const GARMENT_COLORS = [
  '#14161a', '#2b2f3a', '#3e4a5c', '#2f4a4a', '#4a5d4a', '#6e2a3a', '#7a1f2b', '#8b6b4a',
  '#b9b3a8', '#e9e6df', '#ffffff', '#c7a97a', '#243a5e', '#5b4a63', '#a35d4a', '#7d8a96',
];
export const METALS = ['#c9a45c', '#cfd2d6', '#b87a5a'];
export const ACCENT_COLORS = ['#7a1f2b', '#243a5e', '#2f4a4a', '#14161a', '#c7a97a', '#5b4a63'];

export const HAIR_STYLES = [
  { id: 'short', name: 'Short crop' },
  { id: 'sidepart', name: 'Side part' },
  { id: 'slick', name: 'Slicked back' },
  { id: 'buzz', name: 'Buzz cut' },
  { id: 'pixie', name: 'Pixie' },
  { id: 'bob', name: 'Chin bob' },
  { id: 'long', name: 'Long straight' },
  { id: 'wavy', name: 'Long wavy' },
  { id: 'ponytail', name: 'Ponytail' },
  { id: 'bun', name: 'Top bun' },
];

// colors = [top / jacket, bottom, shirt-underneath]
// top: blazer | shirt | blouse | knit | tee | dress     legs: trousers | wide | jeans | pencil | midi | dress | gown
export const OUTFITS = {
  f: [
    { id: 'f_suit', name: 'Tailored trouser suit', cat: 'Office', top: 'blazer', legs: 'trousers', sleeves: 'long', colors: ['#2f4a4a', '#2f4a4a', '#e9e6df'] },
    { id: 'f_blouse_skirt', name: 'Blouse and pencil skirt', cat: 'Office', top: 'blouse', legs: 'pencil', sleeves: 'long', colors: ['#e9e6df', '#6e2a3a', '#e9e6df'] },
    { id: 'f_shirt_wide', name: 'Shirt and wide trousers', cat: 'Office', top: 'shirt', legs: 'wide', sleeves: 'long', colors: ['#ffffff', '#2b2f3a', '#ffffff'] },
    { id: 'f_knit', name: 'Knit and trousers', cat: 'Business casual', top: 'knit', legs: 'trousers', sleeves: 'long', colors: ['#b9b3a8', '#3e4a5c', '#b9b3a8'] },
    { id: 'f_dress_day', name: 'Sheath dress', cat: 'Elegant', top: 'dress', legs: 'dress', sleeves: 'short', colors: ['#243a5e', '#243a5e', '#243a5e'] },
    { id: 'f_dress_eve', name: 'Evening gown', cat: 'Evening', top: 'dress', legs: 'gown', sleeves: 'none', colors: ['#14161a', '#14161a', '#14161a'] },
    { id: 'f_midi_skirt', name: 'Silk top and midi skirt', cat: 'Evening', top: 'blouse', legs: 'midi', sleeves: 'short', colors: ['#c7a97a', '#4a5d4a', '#c7a97a'] },
    { id: 'f_casual', name: 'Tee and jeans', cat: 'Casual', top: 'tee', legs: 'jeans', sleeves: 'short', colors: ['#e9e6df', '#3e4a5c', '#e9e6df'] },
  ],
  m: [
    { id: 'm_suit', name: 'Three-piece-style suit', cat: 'Formal', top: 'blazer', legs: 'trousers', sleeves: 'long', colors: ['#2b2f3a', '#2b2f3a', '#e9e6df'] },
    { id: 'm_shirt', name: 'Shirt and trousers', cat: 'Office', top: 'shirt', legs: 'trousers', sleeves: 'long', colors: ['#e9e6df', '#3e4a5c', '#e9e6df'] },
    { id: 'm_knit', name: 'Knit and chinos', cat: 'Business casual', top: 'knit', legs: 'trousers', sleeves: 'long', colors: ['#3e4a5c', '#b9b3a8', '#3e4a5c'] },
    { id: 'm_evening', name: 'Dark evening jacket', cat: 'Evening', top: 'blazer', legs: 'trousers', sleeves: 'long', colors: ['#14161a', '#14161a', '#14161a'] },
    { id: 'm_polo', name: 'Polo and chinos', cat: 'Casual', top: 'tee', legs: 'trousers', sleeves: 'short', colors: ['#4a5d4a', '#b9b3a8', '#4a5d4a'] },
    { id: 'm_casual', name: 'Tee and jeans', cat: 'Casual', top: 'tee', legs: 'jeans', sleeves: 'short', colors: ['#ffffff', '#243a5e', '#ffffff'] },
  ],
};

export const SHOES = [
  { id: 'oxford', name: 'Oxfords', for: ['m', 'f'] },
  { id: 'loafer', name: 'Loafers', for: ['m', 'f'] },
  { id: 'sneaker', name: 'Sneakers', for: ['m', 'f'] },
  { id: 'boot', name: 'Ankle boots', for: ['m', 'f'] },
  { id: 'heel', name: 'Heels', for: ['f'] },
  { id: 'flat', name: 'Ballet flats', for: ['f'] },
];

export const ACCESSORIES = [
  { id: 'glasses', name: 'Glasses', for: ['m', 'f'] },
  { id: 'watch', name: 'Watch', for: ['m', 'f'] },
  { id: 'tie', name: 'Tie', for: ['m'] },
  { id: 'necklace', name: 'Necklace', for: ['m', 'f'] },
  { id: 'earrings', name: 'Earrings', for: ['m', 'f'] },
  { id: 'bracelet', name: 'Bracelet', for: ['m', 'f'] },
];

export const findOutfit = (gender, id) => {
  const list = OUTFITS[gender] || OUTFITS.f;
  return list.find((o) => o.id === id) || list[0];
};

export const baseAppearance = (gender) => ({
  gender,
  skin: '#d9a47a',
  faceWidth: 1,
  jaw: 1,
  eyeSize: 1,
  eyeSpacing: 1,
  noseSize: 1,
  lipSize: 1,
  eyeColor: '#3b2415',
  hairStyle: gender === 'm' ? 'short' : 'long',
  hairColor: '#241711',
  height: 1,
  build: 1,
  shoulders: 1,
  hips: 1,
  makeup: { lip: 'none', shadow: 'none', blush: 'none' },
  outfit: { id: OUTFITS[gender][0].id, colors: [...OUTFITS[gender][0].colors] },
  shoes: { id: 'oxford', color: '#14161a' },
  accessories: [],
  accent: '#7a1f2b',
  metal: '#c9a45c',
});

export const DEFAULT_ROSTER = [
  {
    id: 'ceo', name: 'Vikram Sethi', role: 'ceo', locked: true,
    appearance: {
      ...baseAppearance('m'),
      skin: '#d9a47a', hairStyle: 'sidepart', hairColor: '#241711', eyeColor: '#3b2415',
      height: 1.07, build: 1.04, shoulders: 1.06, faceWidth: 1.03, jaw: 1.08,
      outfit: { id: 'm_suit', colors: ['#2b2f3a', '#2b2f3a', '#e9e6df'] },
      shoes: { id: 'oxford', color: '#1c1410' },
      accessories: ['watch', 'tie'], accent: '#7a1f2b',
    },
  },
  {
    id: 'nadia', name: 'Nadia Rao', role: 'nadia', locked: true,
    appearance: {
      ...baseAppearance('f'),
      skin: '#c28a5e', hairStyle: 'long', hairColor: '#0e0a08', eyeColor: '#2b1a10',
      height: 1.01, build: 0.98, hips: 1.08, shoulders: 0.98, faceWidth: 0.96, jaw: 0.92, eyeSize: 1.1, lipSize: 1.1,
      makeup: { lip: '#8c2f3b', shadow: '#6b5a5f', blush: 'none' },
      outfit: { id: 'f_blouse_skirt', colors: ['#e9e6df', '#6e2a3a', '#e9e6df'] },
      shoes: { id: 'heel', color: '#14161a' },
      accessories: ['earrings', 'necklace'], metal: '#c9a45c',
    },
  },
  {
    id: 'isha', name: 'Isha Verma', role: 'isha', locked: true,
    appearance: {
      ...baseAppearance('f'),
      skin: '#e8bf9c', hairStyle: 'wavy', hairColor: '#4a2e1c', eyeColor: '#4a7a4a',
      height: 0.97, build: 0.92, hips: 0.98, shoulders: 0.96, faceWidth: 0.92, jaw: 0.88, noseSize: 0.9,
      makeup: { lip: '#c98a85', shadow: 'none', blush: '#e39a95' },
      outfit: { id: 'f_suit', colors: ['#3e4a5c', '#3e4a5c', '#e9e6df'] },
      shoes: { id: 'flat', color: '#14161a' },
      accessories: ['glasses', 'watch'], metal: '#cfd2d6',
    },
  },
];

export const cloneAppearance = (a) => JSON.parse(JSON.stringify(a));
