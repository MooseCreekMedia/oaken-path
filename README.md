# Oaken Path

P0.8: continuous traveler zoom, rigid house/gear, purposeful fishing and optional 12-minute home day with a short local hike/return. See [P0.8 release evidence and limitations](docs/ART-P08-RELEASE-2026-10-11.md). Native source remains `outputs/`; ⚙ → ☷ → Home day enables the preview. Native alpha remains deferred.

**Approved product vision:** a **tiny floating living diorama** inhabited by an autonomous but influenceable traveler; long-form expeditions/loot, gradually emerging personality and homestead, and lifelong cross-world history. It should feel like a small living Tamagotchi world-object on the desktop, not just a sideways road rendered in 3D.

**Current software reality:** the living-diorama P0 implementation uses a bounded sculpted floating landform, grounded pixel traveler and three views of one Three.js scene. Owner art acceptance is still pending; no production lifelong-life simulator exists yet. The player tends equipment/progression while the traveler auto-explores/battles/camps. This is not yet a finished Steam game.

## Run and test

The browser game requires no npm dependencies or build step. From the repository root:

```sh
python3 -m http.server 6094 --bind 127.0.0.1 --directory outputs
```

Open `http://127.0.0.1:6094/oaken-path.html`. Use a separate browser profile for tests. Saves are origin-specific: this development URL does not use the deployed game's port-6090 save. A simple server does not implement desktop companion/recenter/native-game endpoints; those integrations belong to the existing Deck deployment, not ordinary development.

With Node 20+ available, run `npm test`. Tests use disposable in-memory state and do not load Chrome saves. `node tests/autonomy.cjs` is an accelerated 1,800-simulated-second check, not an elapsed soak. The Deck's existing bundled Node can run these files directly when Node/npm are absent from host PATH.

## Architecture and current state

Plain JavaScript simulation at 10 Hz with a locally bundled Three.js r180 WebGL2 view capped at 30 fps. One orthographic camera follows deterministic rolling terrain; the existing Canvas view remains a recovery fallback. No engine/build-tool migration. State/simulation, inventory/progression, persistence, journey engine, authored actor poses and layered rendering are separate modules under `outputs/`. Original PNG/JSON body assets have editable code sources; [asset pipeline](outputs/ASSET-PIPELINE.md) documents the exporter and its optional Canvas dependency.

Use [current state](outputs/CURRENT-STATE.md), [specification](outputs/V1-SPEC.md) and [Cohesion 0.1 results](outputs/COHESION-0.1-RELEASE-CHECKS.md) for behavior, verification and limitations. [Journey authoring](outputs/JOURNEY-AUTHORING.md) describes original content packs. [Changelog](CHANGELOG.md) records completed changes. The historical visual report applies to its own build.

**Start here:** [Controlling Product Manifest & Roadmap](docs/PRODUCT-MANIFEST-AND-ROADMAP.md) → [Design Bible v0.3](docs/OAKEN-PATH-DESIGN-BIBLE.md) → [Next owner-approved visual coding assignment](docs/NEXT-CODEX-ASSIGNMENT-LIVING-DIORAMA.md). These capture the completed travel/life/home/combat interviews and owner's rejection of the previous visually flat road-like presentation. Design intent is not deployed runtime evidence.

## Preservation and collaboration

Read [recovery](docs/RECOVERY.md) and [implementation workflow](docs/WORKFLOW.md) before deployment. Git tracks curated game/companion source, assets, tests and authoritative implementation notes. It deliberately excludes runtime saves, credentials, local machine configuration, caches, desktop captures and generated playback/test results. Existing local operational notes and media remain on disk.

The private GitHub repository backs up source, not Chrome saves or the projector installation. Never expose it publicly without Jeff's authorization. Do not run broad cleanup, reset or force-push commands over another session's work.

## NEXT VISUAL FIX — P0.8.1 Storybook Traveler Scale
**P0.8 is delivered but its zoom is NOT visually approved.** Previous source reports 19.56px tall traveler in far globe GLANCE; the owner wants the traveler **nearly the same on-screen height as the visible orb**, standing on top, even at the farthest zoom. Every wheel step inward grows him much larger and reveals real detailed life/gear/action; close should be actor-centric. This intentionally uses magical storybook presentation scale, not strict realistic person/planet ratio. Preserve real actor/sim ID and rigid house/bed/tool contact. **NEXT**: [P0.8.1 controlling zoom correction](docs/NEXT-CODEX-ASSIGNMENT-P081-STORYBOOK-TRAVELER-ZOOM-2026-10-11.md), [GitHub issue #2](https://github.com/MooseCreekMedia/oaken-path/issues/2). Existing one-day loop/fishing/hike are delivered and remain untouched by this correction. Native game last restored to 460×240 at (350,470); Android receiver offline during last restoration, so host and Moonlight verification must be distinguished. No Qt transparency work or new engine.

## Previous completed pass — P0.8 One Day of Life, Rigid Zoom & World Beyond

**P0.7 delivered** at 577fb79: native 360° orbit, quieter collapsible brass/teal drawer, tool-anchored fishing/cooking, three Blender-adapted Kenney CC0 props, ten passing regression suites and existing Moonlight/projector/native-save continuity. **True native alpha floating world is still BLOCKED** by compositor trails and unverified desktop pointer pass-through; opt-in experiment remains disabled. CPU renderer p95 11.8ms at ~30fps in short normal-speed test.

**OWNER-AUTHORIZED NEXT: [P0.8 One Lived Day, Bigger Traveler, Expanded World](docs/NEXT-CODEX-ASSIGNMENT-P08-ONE-DAY-ZOOM-LIFE-2026-10-11.md)** — use existing Codex partner **Alder**, with **Morow** as design coordinator, and async GitHub [issue #1](https://github.com/MooseCreekMedia/oaken-path/issues/1) for tradeoffs. Fix the visible zoom: make the traveler larger in actual screen pixels, keep A-frame/bed/props as rigid objects instead of stretching on curved terrain. Build a context-sensitive fictional day from legitimate camp actions, choose ONE convincing fish or cook hand-to-prop sequence, add a local outing past current visible world edge that returns to original home. Continue the modest license-verified Blender-ready *asset bucket* of props, models, animations, materials and audio with clear provenance, not mass downloads. Alder has creative freedom to challenge/invent within strong existing game/save/perf boundaries. One challenge note, one implementation pass, verified native video and tests, stop for owner's visual review. The owner uses iPad/iPhone for design chat; Steam Deck remains live runtime.

## Journey DNA demo (October 10)

The six-stage Oz **1900 book** study is available in Expeditions without resetting existing progress. UTF-8 text/Markdown source authoring now compiles locally to validated playable route JSON; the original Tidekeeper synopsis is the second fixture. See [implementation, source rights, commands and release checks](docs/JOURNEY-DNA-IMPLEMENTATION-2026-10-10.md). This is a bounded lexical compiler with manual review, not an arbitrary film importer.

## Miniature world and workshop (October 10)

`outputs/world-layout.js` owns deterministic world sampling and additive per-run visual progress; `world-view.js` owns GPU resources and presentation only. Camp and road share terrain and one logical station layout. Equipment is composed from the existing actor painter and item instances. Saved item IDs, inventory, rewards and version 2 are retained.

Open `/workshop.html` on your development server for the isolated item/animation/journey preview. It reads the shipped catalog and explicitly chosen files; it does not read or write game saves. Source compilation remains the existing local developer CLI. Three.js and its MIT license/version hashes are under `outputs/vendor/`; no runtime CDN is needed.

The earlier road rendering is documented in [miniature release checks](docs/MINIATURE-WORLD-RELEASE-2026-10-10.md) for measured results, evidence, limitations and recovery. Live deployment remains port 6090; test port 6092 has a separate origin and never owns the native Profile 1 save.


Art-first P0.5: see [release and recovery notes](docs/ART-P05-RELEASE-2026-10-11.md). Original layered camp/world art, close camera controls and optional same-owner read-only inspection; transparent live desktop mode remains deferred.


P0.6: original Blender-authored functional A-frame/sword, shared experimental curved-world projection and distance-driven journey scenery. See [verified release, evidence, limits and recovery](docs/ART-P06-RELEASE-2026-10-11.md). Owner visual review remains required before further development.

P0.7 implementation: [orbit, instruments, activity and honest transparency gate](docs/ART-P07-RELEASE-2026-10-11.md). Native Chrome remains sole owner; transparent Qt replacement is not enabled.
