Studio art production **partial isolated preview, not art-approved**: [corrections, evidence, verification and recovery](docs/STUDIO-ART-PRODUCTION-2026-10-13.md). Use the existing **Oaken Path Living Preview** shortcut; review evidence is on the Desktop in **Oaken Path Studio Review**. Native deployment remains unchanged.

Living V1 **partial isolated live preview**: [implementation, limitations and recovery](docs/LIVING-V1-CHECKPOINT-2026-10-12.md). Run `python3 outputs/launch-living-preview.py` on the Deck. Native P1.2/Profile1 remains untouched.

P1.5 **partial, source-only review build; NOT deployed/art-approved**: [camera, art, UI and preservation results](docs/IMAGE-LOCKED-P15-REVIEW-2026-10-12.md). Native remains P1.2.

P1.1 integrated demo-forward pass: [release and limitations](docs/DEMO-P11-RELEASE-2026-10-12.md). See the live game at http://127.0.0.1:6090/oaken-path.html; field instruments give direct pack/camp/journey/view access.

# Oaken Path

P1.0 adds source-world planted-step terrain memory, a reversible365-day calendar, independent real-date holiday hooks and a small interaction registry. Corrects the native legacy Moss charm/skin/clothing mapping and rest seat contact. See [P1.0 verification and limitations](docs/WORLD-P10-RELEASE-2026-10-11.md). One simulation/save owner remains; no new assets or alpha-host work. Stop for owner visual review.

**Approved product vision:** a **tiny floating living diorama** inhabited by an autonomous but influenceable traveler; long-form expeditions/loot, gradually emerging personality and homestead, and lifelong cross-world history. It should feel like a small living Tamagotchi world-object on the desktop, not just a sideways road rendered in 3D.

**Current software reality:** the living-diorama P0 implementation uses a bounded sculpted floating landform, grounded articulated traveler and three views of one Three.js scene. Owner art acceptance is still pending; no production lifelong-life simulator exists yet. The player tends equipment/progression while the traveler auto-explores/battles/camps. This is not yet a finished Steam game.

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

**Start here:** [Controlling Product Manifest & Roadmap](docs/PRODUCT-MANIFEST-AND-ROADMAP.md) → [Design Bible v0.9](docs/OAKEN-PATH-DESIGN-BIBLE.md) → [P0.9 controlling assignment](docs/NEXT-CODEX-ASSIGNMENT-P09-FIRST-BEAUTIFUL-MINUTE-2026-10-11.md). These capture the completed travel/life/home/combat interviews and owner's rejection of the previous visually flat road-like presentation. Design intent is not deployed runtime evidence.

## Preservation and collaboration

Read [recovery](docs/RECOVERY.md) and [implementation workflow](docs/WORKFLOW.md) before deployment. Git tracks curated game/companion source, assets, tests and authoritative implementation notes. It deliberately excludes runtime saves, credentials, local machine configuration, caches, desktop captures and generated playback/test results. Existing local operational notes and media remain on disk.

The private GitHub repository backs up source, not Chrome saves or the projector installation. Never expose it publicly without Jeff's authorization. Do not run broad cleanup, reset or force-push commands over another session's work.

## P0.9.1 — IMPLEMENTED; STOP FOR OWNER VISUAL REVIEW

**P0.9 visual review received:** The game is technically delivered at acc5780, but owner says the art still looks like a dated primitive demo. Next solution is **source/compare two existing legally licensed skinned humanoids** (Quaternius universal base+fantasy modular outfits+animation library and/or OpenGameArt CC0 modular Blender RPG characters), choose one visually superior rig, actually adapt and integrate into Three; design pixel-treated faceted/glowing 2.5D appearance and proper gloves/gauntlets, armor, leggings/greaves/boots, weapons/bow/quiver where legitimate game items exist. Three real LOD levels: simplified far globe/hero yet bold silhouette at 0.7–1.0 globe, readable mid activity, detailed close hands/gear/body. Prove one seated/working activity with chair/tool linked through scroll and one artistically improved house interior/outhouse OR lake/waterfall/shore. These are distinct next gates, not an excuse to invent items or thousands of animations immediately.

**Single controlling Alder brief:** [P0.9.1 Blender Lookdev](docs/NEXT-CODEX-ASSIGNMENT-P091-ASSET-FIRST-BLENDER-LOOKDEV-2026-10-11.md), [GitHub issue #4](https://github.com/MooseCreekMedia/oaken-path/issues/4), [Asset-first strategy](docs/OAKEN-PATH-ASSET-FIRST-ART-STRATEGY-2026-10-11.md), [research-only asset intake registry](outputs/assets/curated/research-intake-2026-10-11.json). Preserve license provenance and distinction between CC0 raw republishable and game-embedded-only terms. Free glTF/FBX may be imported into Blender; native .blend source tiers may not be free. Existing P0.9 completed engineering Issue #3 is closed. Preserve single live Deck Chrome owner/saves/projector/related apps; desktop alpha still blocked; no swap cleanup without exact-path approval. Release one tested native 460×240 art-quality slice and STOP for visual review.

## PREVIOUS — P0.9 DEPLOYED, VISUALLY NOT ACCEPTED

**Owner verdict:** P0.8 is technically implemented (optional day, actual fishing, zoom/camera logic, local hike and return), but visual fidelity is still a very weak demo compared to reference photographs/concept art. P0.8.1 storybook-only fix was prepared but UNSENT; its GitHub issue #2 has been closed as superseded. Do not run both jobs.

**COMPLETED HISTORICAL CODING BRIEF:** [P0.9 First Beautiful Minute](docs/NEXT-CODEX-ASSIGNMENT-P09-FIRST-BEAUTIFUL-MINUTE-2026-10-11.md), [Issue #3](https://github.com/MooseCreekMedia/oaken-path/issues/3) remains open until owner visual acceptance. Alder delivered source and native game at acc5780; see [P0.9 Release](docs/ART-P09-RELEASE-2026-10-11.md). 12 suites, fresh Moonlight receiver capture, original articulated traveler, improved woodland/foliage/feet/water and 0.766 far traveler:globe silhouette ratio. STILL NOT ARTISTICALLY ACCEPTED; superseded by the bounded P0.9.1 implementation.

**Visual gate:** at MAX distance traveler is nearly same on-screen height as the tiny grassy ball, physically appearing to stand on top. Every inner scroll grows him and reveals genuine body, pack, headgear, hands, weapon and actual action. Far→middle→close is one seamless same actor/task in one simulation, no rubbery A-frame; near character is main focus. Give the world convincing landscape, dense but readable natural textures/material, pond and ridge, deep soil/roots underside, convincing timber house/interior and camp life, animated wind grass/leaves and footstep/soil contact with actual shadow/light. Preserve fully functional previous game and show truly improved real native 460×240 footage, not glossy static mockup. Full seasons, snow/rain, persistent grass-wear→stone paths, action grammar, monkey spaceship and visits are FUTURE stages in Roadmap. True no-background alpha floating desktop is high priority final target but Qt redraw/click-through is still BLOCKED; no fake CSS alpha or second save owner.

**Operating:** one coder Alder, one 10Hz sim/save and Chrome Profile1. Preserve 88 catalog, imports, all Desk projector/KWin/Sunshine/monkey/clock/windows. Last restored visible game at 460×240 (350,470); Android receiver was offline so host window ≠ fresh Moonlight proof. Curate only verified/legal Blender-ready assets. If storage constrained, inspect but never delete guessed Tarkov swap/partitions or active system swap without exact-path owner approval. Honest visual and technical reporting, private recovery, stop for owner review.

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

P1.2 haunted greenhouse art reset: see [release, limitations and recovery](docs/ART-P12-RELEASE-2026-10-12.md). Live eight-angle pixel traveler, coordinated original copper/ink art, native instruments; owner artistic review remains required.

P1.3 reconstruction is an undeployed review branch; see [review report](docs/REFERENCE-P13-RELEASE-2026-10-12.md). Native P1.2 remains the working version pending art acceptance.

The owner rejected the first P1.3 visual result. Its structural correction remains an isolated review build: [correction report](docs/REFERENCE-P13-CORRECTION-2026-10-12.md). No native replacement is authorized by passing tests.

P1.4 remains a **partial, undeployed art review branch**, not an exact reference match: [evidence, tests and preservation](docs/REFERENCE-P14-REVIEW-2026-10-12.md). Native P1.2 remains intact.

## Companion miniature preview — 13 October 2026

Use the existing **Oaken Path Living Preview** desktop shortcut. It restores the single isolated 6099 preview; native Profile1/6090 is unchanged. Click the world for four petals, drag to orbit and scroll to zoom. Companion → Move/Resize invokes KDE placement; move the pointer then click. Pin, size, Hide and scene Recenter are there too. The shortcut restores a hidden companion. Position/size/pin are private under `~/.local/state/oaken-companion/`, sampled every15s.

This is an honest **frameless opaque fallback**, not compositor transparency. Existing activities and saves are reused. Hidden/minimized Chrome can throttle/pause activity. See [the companion release](docs/COMPANION-MINIATURE-RELEASE-2026-10-13.md) for evidence, limits and recovery. Do not open a duplicate simulator or import a test save.

## Physical TCL review

Desktop **Oaken Path — Show on TCL** puts the same companion/save on the EDID-identified connected TCL. **Oaken Path — Return to Mini** restores a small draggable window safely on the physical Deck screen. Both actions are also under the Companion petal. No second simulation, native6090 change or projector work. See [TCL review evidence and recovery](docs/TCL-TV-REVIEW-2026-10-13.md).

## Blender-led living-world art review — 14 October

The existing6099 companion now uses a ground-reaching glazed A-frame, clarified cellar/kitchen circulation, original painted/normal-mapped surfaces, denser wind-driven grass, warm contact lighting and soft lit atmosphere/water reflections. Native6090 is unchanged. **Show on TCL / Return to Mini** remain the two desktop actions. See [art release/evidence/recovery](docs/LIVING-WORLD-ART-RELEASE-2026-10-14.md). Source checkpoint: `art-quality-baseline-20261013` at290dfce. Artistic fidelity is still partial; await owner review.
