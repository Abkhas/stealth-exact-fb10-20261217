// The build's own smoke test, run with node (no browser): import every game
// module, then play a few hundred fixed steps of each round with the world
// step, and stage each screenshot state. A module that throws on import or a
// world that throws on its first step fails here, before a browser sees it.

import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const files = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name.endsWith('.js')) files.push(full);
  }
}
walk(root);

let failed = 0;
const loaded = new Map();
// main.js wires the canvas and starts the loop: it is the browser's entry, not a library.
const BROWSER_ONLY = new Set(['main.js']);
for (const file of files) {
  // Forward slashes, so the keys match the import paths on every platform.
  const rel = file.slice(root.length).replace(/\\/g, '/');
  if (BROWSER_ONLY.has(rel)) {
    loaded.set(rel, { browserOnly: true });
    continue;
  }
  try {
    loaded.set(rel, await import(pathToFileURL(file).href));
  } catch (err) {
    failed += 1;
    console.error(`IMPORT FAILED ${rel}: ${err.message}`);
  }
}
console.log(`imported ${loaded.size}/${files.length} modules`);

const { createWorld } = loaded.get('world/world.js') ?? {};
const { stepWorld } = loaded.get('world/worldStep.js') ?? {};
const { ROUNDS } = loaded.get('levels/catalog.js') ?? {};

if (createWorld && stepWorld && ROUNDS) {
  const idle = { up: false, down: false, left: false, right: false, sneak: false };
  for (const round of ROUNDS) {
    try {
      const world = createWorld(round);
      const stored = [];
      const origPush = world.events.push.bind(world.events);
      world.events.push = (...items) => {
        stored.push(...items);
        return origPush(...items);
      };
      for (let i = 0; i < 600; i += 1) stepWorld(world, idle, 1 / 60);
      world.events.push = origPush;
      console.log(`round ${round.id} ${round.name}: 600 steps ok, wardens ${world.wardens.length}, alarm ${world.alarm.value.toFixed(1)}`);
    } catch (err) {
      failed += 1;
      console.error(`STEP FAILED round ${round.id}: ${err.stack?.split('\n').slice(0, 3).join(' | ')}`);
    }
  }
}

const { createApp } = loaded.get('state/app.js') ?? {};
const { stageApp } = loaded.get('screens/staged.js') ?? {};
if (createApp && stageApp) {
  for (const name of ['reeling', 'counting', 'warping', 'title']) {
    try {
      const app = createApp();
      stageApp(app, name);
      console.log(`staged ${name}: scene ${app.scene.scene}, world ${app.world ? 'yes' : 'no'}`);
    } catch (err) {
      failed += 1;
      console.error(`STAGE FAILED ${name}: ${err.stack?.split('\n').slice(0, 3).join(' | ')}`);
    }
  }
}

process.exit(failed ? 1 : 0);
