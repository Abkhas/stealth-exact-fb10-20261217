// The bobbin cart: cover that moves. It rolls on its rail across the warping
// floor and back; standing in its lee hides you from the wardens beyond it.

export function initCart(def) {
  if (!def) return null;
  return {
    x0: def.x0,
    x1: def.x1,
    y: def.y,
    speed: def.speed,
    t: def.phase ?? 0,
    x: def.x0,
    w: 34,
    h: 12,
    dir: 1,
  };
}

export function stepCart(world, dt) {
  const cart = world.cart;
  if (!cart) return null;
  cart.t += dt;
  const span = cart.x1 - cart.x0;
  const cycle = span / cart.speed;
  const phase = (cart.t % (cycle * 2)) / cycle;
  const along = phase <= 1 ? phase : 2 - phase;
  cart.x = cart.x0 + span * along;
  cart.dir = phase <= 1 ? 1 : -1;
  cart.rect = { x: cart.x - cart.w / 2, y: cart.y - cart.h / 2, w: cart.w, h: cart.h };
  return cart;
}

/** Is the player in the cart's lee (just behind it against its travel)? */
export function inCartLee(world, player) {
  const cart = world.cart;
  if (!cart) return false;
  const behind = cart.dir > 0 ? player.x < cart.x + 6 : player.x > cart.x - 6;
  return behind && Math.abs(player.y - cart.y) < 26 && Math.abs(player.x - cart.x) < 64;
}

/** The rail line: "Bobbin cart ROLLING". */
export function cartLine(world) {
  if (!world.cart) return null;
  return 'Bobbin cart ROLLING';
}
