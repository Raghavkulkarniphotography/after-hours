// Facial expression targets. smile: -1 frown .. 1 grin. brow: raise. tilt: + worried / - angry. eye: openness.
export const EXPRESSIONS = {
  neutral:   { smile: 0.12, brow: 0,    tilt: 0,     eye: 1,    browL: 0,    browR: 0 },
  smile:     { smile: 0.8,  brow: 0.1,  tilt: 0,     eye: 0.95, browL: 0,    browR: 0 },
  soft:      { smile: 0.45, brow: 0.1,  tilt: 0.05,  eye: 0.82, browL: 0,    browR: 0 },
  amused:    { smile: 1,    brow: 0.2,  tilt: 0,     eye: 0.9,  browL: 0,    browR: 0.25 },
  serious:   { smile: -0.05,brow: -0.2, tilt: -0.15, eye: 0.95, browL: 0,    browR: 0 },
  skeptical: { smile: -0.05,brow: 0,    tilt: 0,     eye: 0.85, browL: -0.1, browR: 0.5 },
  surprised: { smile: 0,    brow: 0.6,  tilt: 0,     eye: 1.25, browL: 0,    browR: 0, open: 0.5 },
  worried:   { smile: -0.3, brow: 0.2,  tilt: 0.35,  eye: 1,    browL: 0,    browR: 0 },
  annoyed:   { smile: -0.4, brow: -0.2, tilt: -0.3,  eye: 0.8,  browL: 0,    browR: 0 },
};
