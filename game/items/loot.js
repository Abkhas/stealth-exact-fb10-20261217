// Loot: silk and prizes on the floor. E takes the nearest one in reach; the
// dollar total and SILK x/y rise with it, and the prize opens the canal door
// in a heist.

export function nearestLoot(world, player, reach = 30) {
  let best = null;
  let bestD = reach;
  for (const item of world.loot) {
    if (item.taken) continue;
    const d = Math.hypot(item.x - player.x, item.y - player.y);
    if (d < bestD) {
      bestD = d;
      best = item;
    }
  }
  return best;
}

export function takeLoot(world, item) {
  if (!item || item.taken) return false;
  item.taken = true;
  world.money += item.amount;
  world.silkTaken += 1;
  world.events.push({ kind: 'loot', x: item.x, y: item.y, amount: item.amount });
  return true;
}

export function silkCount(world) {
  return `${Math.min(world.silkTaken, world.silkTotal)}/${world.silkTotal}`;
}
