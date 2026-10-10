# World pack worksheet — original journeys

Use this to turn a story reference into authored game data. Importing JSON does not analyze a film or generate its art. This prototype ships original characters, names and objects; references stay in private creative notes. Record the origin and permission for any supplied material before selecting content.

## Worked route: The Misfiled Heirloom

Premise: a courier carries a misplaced, troublesome heirloom to its keeper. A physical journey connects locations; this is not a dream. The legacy ID `fellowship-echo` is retained solely for save compatibility.

| Story function | Original destination and imagery | Discoveries and camp |
|---|---|---|
| Leave safety | Mosswick orchard; muted green layers | Flint, bedroll; clearing |
| Cross dangerous country | Ridge roads, wolves and weather | Cooking equipment; dry shelter |
| Ascend | Cold mountain approaches and distant silhouettes | Warm equipment; protected ledge |
| Enter the unknown | Cavern halls, columns and warm lamp glow | Luminous staff; sheltered camp |
| Face a guardian | Brass Night Sorter | Every third retaliation pulses harder; Rare-or-better drop |
| Recover and decide | Waterside refuge and the keeper | Fishing when a rod and water are available; keep/return choice |

The supplied route contains nine ordered stages, 288 steps. Compatible encounters and sites vary by repeat seed; authored final landmarks stay ordered. Explicit repeat archives the outcome and preserves gear, XP, skills and resources. It starts a new run rather than paying the old finale again.

## Comparison: Neon Tidelands

Three stages, 72 steps: contrasting neon colors, city structures and watery edges. A location-specific noodle shift earns eight coins. The courier carries the same item instances and appearance recipes into this route. This proves a second authored setting; it is not a complete second game.

## Supported contract

Copy an existing JSON pack. Retain its required legacy `loot` definitions and valid catalog references. Schema versions 1 and 2 remain compatible; new packs use version 2. Keep imports below 200 KB and 64 stages.

- Top level: `version`, `id`, `title`, `seed`, `stages`, `loot`, optional `catalogVersion`, `pools`, `premise`, `ending`, `worldPack`.
- `worldPack`: version 1, a concise `summary`, and `provenance` describing original authorship or licensed source. See the shipped examples for exact shape.
- Stage: `name`, supported `biome`, `steps`, `palette`, `encounters`, optional `pool`, `templates`, `landmark`, `story`, `campSites`, `boss`.
- Camp site: `name`, `kind` (`clearing` or `shelter`), `water` boolean. Selection is seeded and persists across reload. Water gates fishing.
- Boss: battle, golem family, `mechanic: "pulse"`; the boss occupies the penultimate step. The last step remains the authored landmark.
- Job: `job: "noodle-shift"` on an encounter. Other jobs need implementation before import.

Validate, export/reimport in a disposable fixture, preview all required scenery/actions, then review the selected content before importing into a player's profile. New imports reject unknown top-level and stage fields and unsupported boss/job/camp definitions. Existing saved imports retain compatibility. Do not assume arbitrary encounter annotations have executable meaning.

## Explicit extension backlog

Boat, kayak, train, pony, horse, sled, motorcycle and space transitions; transport-specific pack stowage; mud, hippos, underwater hazards; elaborate cooking recipes; inn management; additional boss mechanics; movie analysis tools; cross-player encounters and market trading are not implemented by this contract. Add validated data, suitable art, simulation and tests together. Finite seeded combinations are repeatable, not literally infinite content.
