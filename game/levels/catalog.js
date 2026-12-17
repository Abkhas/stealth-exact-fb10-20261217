// The seven rounds in order. Each level file owns one round's rooms, wardens,
// props and site systems; this catalog is the only list that decides order,
// pars and totals.

import { round1DyeHall } from './round1DyeHall.js';
import { round2SpinningGallery } from './round2SpinningGallery.js';
import { round3CountingHouse } from './round3CountingHouse.js';
import { round4ReelingLoft } from './round4ReelingLoft.js';
import { round5PatternLoft } from './round5PatternLoft.js';
import { round6WarpingShed } from './round6WarpingShed.js';
import { round7BoilerHouse } from './round7BoilerHouse.js';

export const ROUNDS = [
  round1DyeHall,
  round2SpinningGallery,
  round3CountingHouse,
  round4ReelingLoft,
  round5PatternLoft,
  round6WarpingShed,
  round7BoilerHouse,
];

/** 29 in all; the footer and title count it rather than trusting a literal. */
export const TOTAL_WARDENS = ROUNDS.reduce((sum, r) => sum + r.wardens.length, 0);
