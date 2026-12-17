// Tools: the spool (a throwable that clatters), lint (smoke that masks you a
// breath longer) and the pick (holds to a lock). Counts live in the footer,
// selection is 1 2 3, and the active tool's function line is always shown.

import { TOOLS, TOOL_ORDER } from '../config.js';

export function createToolbelt() {
  const counts = { spool: 2, lint: 0, pick: 0 };
  return { counts, active: 'spool', order: TOOL_ORDER };
}

export function selectTool(belt, index) {
  const key = TOOL_ORDER[index];
  if (key) belt.active = key;
  return belt.active;
}

/** Take one of the active tool; false when none is left. */
export function useTool(belt) {
  const key = belt.active;
  if ((belt.counts[key] ?? 0) <= 0) return false;
  belt.counts[key] -= 1;
  return true;
}

export function toolFunction(key) {
  return TOOLS[key].function;
}

export function toolName(key) {
  return TOOLS[key].name;
}

export function toolPrice(key) {
  return TOOLS[key].price;
}
