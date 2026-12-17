# Hushmill

[![MIT license](https://img.shields.io/badge/license-MIT-d8b878)](LICENSE)
[![static files](https://img.shields.io/badge/build-none%2C%20static%20files-d8b878)](game/index.html)
[![7 rounds](https://img.shields.io/badge/7%20rounds-%C2%B7%2029%20wardens-%C2%B7%206%20systems-d8b878)](game/levels/catalog.js)

A silk mill after dark, seen from above. You are a shadow that learned to
talk its way past lanterns: seven rounds, twenty-nine wardens, six mill
systems, and one way out, by the canal door.

## Play

Open `game/index.html` from any static HTTP server (or run `node serve.ts`
and open http://localhost:8080). No build step, no network requests: every
script, image and sound is a file under `game/`.

- WASD move, Shift tiptoe, E take, 1 2 3 tools, click throw, P pause.

## What is in the mill

- Seven rounds in `game/levels/`, three of them heists (Counting House,
  Pattern Loft, Boiler House), each with its own hand-placed rooms, doors,
  patrol routes and mill systems.
- Wardens with raycast-clipped vision cones, suspicion that rises and
  decays, near misses, hearing, and bells that bring them running.
- Six mill systems: bells, the lamp-lighter, the loom beat, the cart, the
  sluice and the brass eye.
- Tools: Spool ($25), Lint ($150), Pick ($75).
- The hush: green lamplight that hides you, pink footfall that does not.

## Screenshots

`screenshots/` holds four real renders at 1024x640: the Reeling Loft, the
Counting House, the Warping Shed and the title.

## Hand in

`node main.ts` copies `game/` and `screenshots/` to the output directory and
writes its dossier (`MAKEFUN_OUTPUT_DIR` stands in for `/output` locally).

## License

MIT, see [LICENSE](LICENSE).
