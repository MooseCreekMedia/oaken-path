# Oaken Path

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

## Current visual pass — P0.6 ball → draped world → flat and real objects

**P0.5 delivered** at private commit **3802864** (source/release [P0.5 verification](docs/ART-P05-RELEASE-2026-10-11.md)): original procedural/Three materials and camp, three zooms, wheel/drag, 9 tests, same-game read-only inspector, preserved native saves/projector. Owner reviewed and rates the aesthetic as only **~25%** of the intended Blender-quality living world. Previous P0.5 [implementation brief](docs/NEXT-CODEX-ASSIGNMENT-DESKTOP-DIORAMA-INSPECT-2026-10-11.md) is completed history, not the next action.

**NEXT controlling pass**: [P0.6 Functional A-frame, Sword & Spherical World](docs/NEXT-CODEX-ASSIGNMENT-P06-WORLD-SHAPE-FUNCTIONAL-ART-2026-10-11.md). One inhabitable A-frame/greenhouse shelter and recognizable equipped sword/character action with original dimensional assets (prefer Blender→GLB when practical). Treat far camera as a little living BALL, mid camera as cloth draped over curved sphere/table, and close camera as almost flat terrain, preserving every actor/prop and the single sim. During journey visual landscape progresses with traveler, not an infinite loop over identical island props; home remains mostly anchored. Real detailed native-size screenshots and video, source backup and tests before owner judges next quality milestone. Desktop alpha transparent live game remains deferred. See [Manifest v0.5](docs/PRODUCT-MANIFEST-AND-ROADMAP.md) and [Bible v0.5](docs/OAKEN-PATH-DESIGN-BIBLE.md).

## Journey DNA demo (October 10)

The six-stage Oz **1900 book** study is available in Expeditions without resetting existing progress. UTF-8 text/Markdown source authoring now compiles locally to validated playable route JSON; the original Tidekeeper synopsis is the second fixture. See [implementation, source rights, commands and release checks](docs/JOURNEY-DNA-IMPLEMENTATION-2026-10-10.md). This is a bounded lexical compiler with manual review, not an arbitrary film importer.

## Miniature world and workshop (October 10)

`outputs/world-layout.js` owns deterministic world sampling and additive per-run visual progress; `world-view.js` owns GPU resources and presentation only. Camp and road share terrain and one logical station layout. Equipment is composed from the existing actor painter and item instances. Saved item IDs, inventory, rewards and version 2 are retained.

Open `/workshop.html` on your development server for the isolated item/animation/journey preview. It reads the shipped catalog and explicitly chosen files; it does not read or write game saves. Source compilation remains the existing local developer CLI. Three.js and its MIT license/version hashes are under `outputs/vendor/`; no runtime CDN is needed.

The earlier road rendering is documented in [miniature release checks](docs/MINIATURE-WORLD-RELEASE-2026-10-10.md) for measured results, evidence, limitations and recovery. Live deployment remains port 6090; test port 6092 has a separate origin and never owns the native Profile 1 save.


Art-first P0.5: see [release and recovery notes](docs/ART-P05-RELEASE-2026-10-11.md). Original layered camp/world art, close camera controls and optional same-owner read-only inspection; transparent live desktop mode remains deferred.


P0.6: original Blender-authored functional A-frame/sword, shared experimental curved-world projection and distance-driven journey scenery. See [verified release, evidence, limits and recovery](docs/ART-P06-RELEASE-2026-10-11.md). Owner visual review remains required before further development.
