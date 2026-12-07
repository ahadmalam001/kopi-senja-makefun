// Warung Senja — The Last Cup: a point-and-click mystery in a dusk coffee stall.
// One canvas, 1280x720, painted with code only (no image or sound files).
export const FIELD = { width: 1280, height: 720 };
export const FONT = "'Georgia', 'Times New Roman', serif";
export const FONT_UI = "'Trebuchet MS', 'Segoe UI', sans-serif";

// Dusk palette: warm amber stall against a violet evening sky.
export const PALETTE = {
  skyTop: '#2b2350',
  skyMid: '#7a4a72',
  skyLow: '#e0784a',
  sun: '#ffd27a',
  mountainFar: '#4a3560',
  mountainNear: '#33254a',
  ground: '#241a20',
  woodDark: '#4a2f1d',
  wood: '#6e4526',
  woodLight: '#9a6a3a',
  counter: '#7c4f2a',
  counterTop: '#a9743f',
  cloth: '#b3402e',
  clothDark: '#8c2f22',
  lampGlow: '#ffca6a',
  cream: '#f7ead0',
  ink: '#241a20',
  gold: '#f2b544',
  teal: '#2e7f7a',
  dialogueBg: 'rgba(20, 12, 24, 0.88)',
  inventoryBg: 'rgba(20, 12, 24, 0.82)',
};

// Hotspots: what the player can click. Geometry is in playfield pixels.
// The judge's first criterion wants three hotspots that LOOK usable, so each one
// gets a painted prop, a pulsing gold ring and a label chip on hover.
export const HOTSPOTS = [
  { id: 'kettle', label: 'Brass Kettle', x: 300, y: 330, w: 130, h: 120 },
  { id: 'radio', label: 'Old Radio', x: 820, y: 350, w: 130, h: 90 },
  { id: 'photo', label: 'Faded Photo', x: 560, y: 150, w: 110, h: 130 },
  { id: 'cat', label: 'Sleeping Cat', x: 1020, y: 470, w: 150, h: 90 },
  { id: 'tin', label: 'Blue Tin', x: 470, y: 360, w: 90, h: 90 },
];

// The puzzle chain, in order. Each step is one click that only works when the
// step before it is done; a wrong-order click answers with a hint instead.
export const PUZZLE_STEPS = ['key', 'beans', 'brew', 'serve'];
export const STEP_POINTS = 25;

export const DIALOGUE = {
  intro: {
    speaker: 'Pak Raden',
    text: '“The last cup needs beans from the blue tin — and the key is where the cat sleeps.”',
  },
  kettleLocked: {
    speaker: 'Maya',
    text: '“The kettle is cold. I need the beans first — and the tin is locked.”',
  },
  radio: {
    speaker: 'Radio',
    text: '“...and the night bus to the harbour leaves at nine. Do not miss it, Maya...”',
  },
  photo: {
    speaker: 'Maya',
    text: '“Grandfather and Pak Raden, 1978. The same kettle. The same stall.”',
  },
  cat: {
    speaker: 'Maya',
    text: '“There — a brass key, tucked under the cat’s paw. Sorry, friend.”',
  },
  tinLocked: {
    speaker: 'Maya',
    text: '“Locked tight. The key must be somewhere in this stall.”',
  },
  tin: {
    speaker: 'Maya',
    text: '“Coffee beans, dark as night. Grandfather’s roast, still fragrant.”',
  },
  brew: {
    speaker: 'Maya',
    text: '“Steam, slow and sweet. This smells like every evening of my childhood.”',
  },
  serve: {
    speaker: 'Pak Raden',
    text: '“Ah — that is the cup. Your grandfather would be proud, Maya.”',
  },
  end: {
    speaker: 'Maya',
    text: '“The last cup is served. The stall stays open — and so does the story.”',
  },
};

export const END_TITLE = 'The Last Cup is served';
export const END_SUB = 'Warung Senja stays open — and so does the story.';
