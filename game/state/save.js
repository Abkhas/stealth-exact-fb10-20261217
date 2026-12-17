// What the mill remembers between visits: the furthest round cleared. Kept in
// localStorage when the browser allows it, and quietly dropped when it does not.

const KEY = 'hushmill.campaign';

export function loadCampaign() {
  try {
    const raw = globalThis.localStorage?.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (typeof data?.index !== 'number') return null;
    return { index: data.index, cleared: new Set(data.cleared ?? []) };
  } catch {
    return null;
  }
}

export function saveCampaign(campaign) {
  try {
    globalThis.localStorage?.setItem(KEY, JSON.stringify({ index: campaign.index, cleared: [...campaign.cleared] }));
  } catch {
    // Storage is a convenience, never a requirement.
  }
}

export function clearSave() {
  try {
    globalThis.localStorage?.removeItem(KEY);
  } catch {
    // Nothing to clear.
  }
}
