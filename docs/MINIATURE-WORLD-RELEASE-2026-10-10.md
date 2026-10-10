# Miniature world — implementation and release checks

2026-10-10. Controlling brief: `docs/SOL-MINIATURE-GAME-EXECUTION.md`. Runtime baseline `d84992e`; clean planning/source checkpoint `9313a34`, tagged `miniature-world-prepass-20261010`. Canonical private repository: `MooseCreekMedia/oaken-path`, host path `/home/deck/Documents/Codex/2026-10-09/so-we-ve-got-this-hy300`.

## Delivered implementation

One locally bundled Three.js r180/WebGL2 view replaces the primary split 320-pixel Canvas road and 460-pixel camp paintings. Real terrain meshes and a winding, rolling road share deterministic world coordinates with grounded sprite actors, enemies, props and camp. Five terrain chunks are recycled offscreen. Trees, stones, grass, original tiled terrain textures, ruined arches, distant mountains, pixel clouds, stars/moon and restrained lights provide depth. The tuned orthographic camera is approximately 15° yaw/21° elevation, with a closer stationary camp composition. This is 3D terrain with pixel-sprite people, not a modeled 3D human.

The original 10 Hz simulation still owns encounters, loot, progression, resources and productive activity transactions. A bounded additive `runs[id].presentation` field tracks physical leg progress; movement pauses during encounters/recovery and cannot double-advance on retreat or manual-camp retries. Old travel saves initialize their partial leg from the existing timer. Rendering smooths toward authoritative positions without advancing simulation. Camp layout migration retains activity phase/elapsed work and rebuilds remaining paths once.

Camp props and simulation consume the shared logical layout. Routes skirt the hearth. The actual equipped pack has one visual owner and is placed by the shelter; sleeping occupies its berth, visible through a cutaway. Existing preparation, work, completion, packing and return-to-road phases drive actor poses. Equipped instances and appearance recipes feed the same painter in travel, combat, camp and preview. Enemy health bars, reward sprites, grounding shadows and modest weapon/fire lighting remain readable at 460×240. Camera/habitat controls use this same world rather than copying it into a second island scene.

`/workshop.html` is a separate developer page: all 88 existing definitions, slot filters, supported attachments, rarity/color/affix inspection, actual animated equipment combinations, shipped journey metadata/palettes and validated compiled/chapter-DNA file preview. It never reads/writes the game save or runs its simulation. Its CLI instructions expose the existing compiler; no new backend or ingestion format was added. Many definitions share modular painters; the interface does not claim 88 unique hand-drawn assets.

## Actual source-import capability

Unchanged: deterministic, bounded lexical ingestion of UTF-8 TXT/Markdown with provenance → reviewed JourneyDNA-0.1 draft → validated playable v2 JSON plus coverage. Original Tidekeeper and six-stage Oz **1900 book** fixtures remain intact. The workshop previews compiled v2/chapter-DNA v1 files; it does **not** compile books in the browser or ingest arbitrary films, PDFs or EPUBs. Source compiler, catalogs and shipped journey JSON were preserved.

## Verification

Eight suites passed: camp, autonomy, restore, integration, appearance, compiler, cinematic and world. World tests cover old partial-travel migration, interrupted travel/camp/reload, retreat retry, new-leg progress, terrain seam continuity, hearth-safe paths, task migration without restart and 1,800 simulated seconds with the new contracts enabled. Existing transaction/restore tests retain exactly-once rewards. Accelerated tests are not elapsed performance soaks.

Final-source browser checks passed in an isolated host Chromium profile on the Deck:

- Original native save fixture retained all 150 bag items, 30 overflow items, equipment, XP and imported journeys; the new schema accepts the backup.
- Inventory stays live; simulation continues while the panel is open.
- 460×240 → 360-wide → expanded → native resizing preserves the canvas and controls.
- Deliberate isolated WebGL context loss shows recovery state, restores successfully and does not reset progress. A simulated unavailable renderer loads the preserved Canvas fallback on a fresh canvas.
- Workshop lists 88 definitions, rejects incompatible attachment previews, validates the Tidekeeper journey, and leaves localStorage byte-for-byte unchanged.
- No JavaScript page errors in the final browser check.

Elapsed stability and native deployment results are recorded below. Earlier interrupted development captures are not release evidence.

## Evidence and measurement method

Evidence remains in private ignored `work/` beneath the canonical project. Workstation captures and profile data are never committed. The before desktop capture is `miniature-before-desktop.png`; the game-only crop is `miniature-before-live.png`. The released movie uses actual CDP frame timestamps at normal speed, full 460×240 capture, and an isolated fresh Oz run with the optional weather detour disabled. It shows real code running: automatic encounters, rewards, camp and departure, rather than an illustrative render. Deliberately positioned sleep/native-save fixtures are labeled separately.

Hardware testing uses ANGLE on the Deck's AMD Custom GPU 0405 (radeonsi vangogh ACO), not `--disable-gpu` or a software-renderer substitute. Frame intervals and CPU render-submit cost are measured separately. Heap is JavaScript heap, not whole-browser RSS; GPU timer-query time is not measured. The previous Canvas baseline was about 1.5 ms CPU p95 / 5 MB heap in the same isolated browser, a short baseline rather than an equivalent long soak.

## Preservation and recovery

Fresh private baseline: `work/preservation-1791627645`, parent permissions 0700. It contains deployed outputs, Profile 1 Local Storage, relevant Sunshine/service/display settings and `oaken-path-v1.json` (0600), validated with the new schema. All 184 initial manifest entries were hash-checked with zero mismatches. The live LevelDB copy is best effort; the validated logical JSON is the preferred save recovery artifact. Neither is an off-device backup.

Save version remains 2, origin `http://127.0.0.1:6090`, Chrome Profile 1, key `oaken-path-v1`. No live database edits or save resets occurred. Source and environment backups are separate. The isolated test origin/profile does not own the native save.

To recover source deliberately: preserve the current state first, inspect checkpoint `miniature-world-prepass-20261010` or the private `deployed-outputs` copy, then replace only the changed application files and refresh only Acre using the established scoped helper. Keep the native profile, services and display configuration intact. Older code ignores the additive presentation metadata; no save downgrade/reset is needed. Never restore raw LevelDB files into running Chrome or broadly restore machine configuration.

## Honest scope limits

This is a working visual vertical slice, not finished Steam-game art. Vegetation, terrain silhouettes and camps remain modular/simple; many actions reuse existing pixel poses. Packing uses a compressed shelter animation, and tool/hand contact and fishing-water alignment need further art refinement. Tent cutaway is a readability compromise. Advanced reflections, dense weather/wildlife, custom biome architecture and bespoke animation variants were cut before compromising the continuous world, save integrity or checks. Camp does not newly grant a tent inventory item; it preserves the established shelter presentation and owned bedding.

The Canvas view is recovery-only, not an alternative success target. GPU performance figures come from the isolated hardware browser; native Chrome and the projector require separate final visual/service checks. No claim is made about an unseen physical Moonlight receiver or GPU elapsed time.

Next bounded pass: polish one existing biome and its camp, focusing on silhouette richness, shelter entry/cleanup and precise held-tool contact while keeping this renderer/simulation contract. No further engine migration is recommended.

## Final release gate record

The final uninterrupted hardware-browser soak ran 604.27 elapsed seconds, completing six automatic camp departures and reaching encounter cursor 24. States included travel, encounter, reward, camp and packing; zero page errors. Final interval p50/p95: 33.3/33.9 ms; final missed-frame share (>50 ms within the retained sample): 0%; CPU render-submit p95: 2.5 ms. Sampled heap ranged 9.5–16.1 MB with garbage-collection variation rather than monotonic growth. Five chunks and nine textures remained bounded; sampled draw-call maximum 52, final triangles 2,974 and final geometries 19 (visible/uploaded counts vary by stage). This is measured frame pacing/CPU work, not a GPU elapsed-time result or whole-process memory measurement.

The native save was backed up again immediately before deployment as `work/preservation-1791627645/native-before-deploy.json` and validated against the release schema. Its manifest entry is additional to the 184 initially verified entries.

Application/source diff checks passed excluding unmodified upstream vendor JS, which contains one upstream space-before-tab warning. Three.js original bytes, MIT license and SHA256/version record were retained.

Implementation commit `49e3334` was pushed to the existing private feature branch, then canonical main was fast-forwarded safely. The established scoped helper refreshed only Acre. Native geometry returned to x350/y470, 460×240; the live screenshot confirms the miniature renderer. The save comparison retained all 150 bag items, 30 overflow items, equipment, progression and imported journeys (level 23, save v2). The completed Oz run remains completed; no expedition was reset.

All 185 preservation manifest entries verified without mismatch. The newest logical save is privately retained at `work/miniature-evidence/native-after.json` (0600). Display configuration hashes and service definitions are unchanged. Sunshine, monkey, monkey-surfaces, autoconnect and wall-web services are active with zero restarts. One Acre, battler, clock and always-above monkey remain present; unrelated window geometry was unchanged. The physical Moonlight receiver was not independently observed.

Final private evidence in `work/miniature-evidence/`:
- `journey.webm`: normal-speed 121.2-second automatic travel/combat/reward/camp/departure run, 460×240.
- `terrain-boundary.webm`: 22-second controlled chapter-boundary fixture, 460×240.
- `miniature-before-live.png` and `miniature-after-live.png`: actual native-window before/after.
- `miniature-sleep-final.png`: controlled sleeping-berth fixture.
- `miniature-stability-soak-results.json`, `native-save-check.json`, `environment-check.json`: measured checks.

Final documentation is committed separately from the deployed implementation. GitHub commit/private status and clean working trees are checked after pushing; the final return supplies the resulting SHA. Recovery remains the pre-pass tag and private baseline above.
