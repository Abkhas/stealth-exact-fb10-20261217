// The campaign: which round is being played, what has been cleared, and the
// flow between rounds (complete -> next, or out of the mill at the end).

import { ROUNDS } from '../levels/catalog.js';

export function createCampaign(startRound = 0) {
  return {
    index: startRound,
    cleared: new Set(),
    completed: false,
    startedAt: null,
  };
}

export function currentRound(campaign) {
  return ROUNDS[Math.min(campaign.index, ROUNDS.length - 1)];
}

/** Mark the round cleared and move to the next; returns true when the mill is done. */
export function advance(campaign) {
  campaign.cleared.add(campaign.index);
  if (campaign.index >= ROUNDS.length - 1) {
    campaign.completed = true;
    return true;
  }
  campaign.index += 1;
  return false;
}

export function roundStatus(campaign, i) {
  if (campaign.cleared.has(i)) return 'cleared';
  if (i === campaign.index) return 'current';
  return 'later';
}
