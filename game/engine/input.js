// Keyboard and mouse: held keys as a small state object, one-shot presses
// drained each step, and the mouse in stage coordinates.

const MOVE_KEYS = {
  KeyW: 'up', ArrowUp: 'up',
  KeyS: 'down', ArrowDown: 'down',
  KeyA: 'left', ArrowLeft: 'left',
  KeyD: 'right', ArrowRight: 'right',
};

export function createInput(canvas, stage) {
  const held = new Set();
  const pressed = new Set();
  const mouse = { x: stage.width / 2, y: stage.height / 2, down: false, clicked: false };

  const onKey = (e, isDown) => {
    if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
    if (isDown) {
      if (!held.has(e.code)) pressed.add(e.code);
      held.add(e.code);
    } else {
      held.delete(e.code);
    }
  };
  window.addEventListener('keydown', (e) => onKey(e, true));
  window.addEventListener('keyup', (e) => onKey(e, false));
  window.addEventListener('blur', () => held.clear());

  const toStage = (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - r.left) / r.width) * stage.width;
    mouse.y = ((e.clientY - r.top) / r.height) * stage.height;
  };
  canvas.addEventListener('mousemove', toStage);
  canvas.addEventListener('mousedown', (e) => {
    toStage(e);
    mouse.down = true;
    mouse.clicked = true;
  });
  window.addEventListener('mouseup', () => {
    mouse.down = false;
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  return {
    mouse,
    held: (code) => held.has(code),
    anyHeld: (codes) => codes.some((c) => held.has(c)),
    pressed: (code) => pressed.has(code),
    takePressed: (code) => {
      const had = pressed.has(code);
      pressed.delete(code);
      return had;
    },
    takeClick() {
      const had = mouse.clicked;
      mouse.clicked = false;
      return had;
    },
    endStep() {
      pressed.clear();
      mouse.clicked = false;
    },
    move: () => ({
      up: MOVE_KEYS.KeyW ? held.has('KeyW') || held.has('ArrowUp') : false,
      down: held.has('KeyS') || held.has('ArrowDown'),
      left: held.has('KeyA') || held.has('ArrowLeft'),
      right: held.has('KeyD') || held.has('ArrowRight'),
      sneak: held.has('ShiftLeft') || held.has('ShiftRight'),
    }),
  };
}
