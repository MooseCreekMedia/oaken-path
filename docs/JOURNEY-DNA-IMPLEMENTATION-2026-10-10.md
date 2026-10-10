# Journey DNA vertical slice — 2026-10-10

## Delivered and architecture

Existing Canvas game, side-on rig, inventory/affix transactions, schema-v2 route importer and local v2 save remain authoritative. `outputs/source-compiler.cjs` ingests bounded strict UTF-8 TXT/Markdown (1 MB), strips control characters, records chapter and paragraph character offsets, lexical evidence/confidence, ordered anchors and SHA256. Approximate categories: locations, roles, foods, tools, transport, hazards and actions. Human chapter selection/provenance review remains essential. `compile` emits only existing runtime schema fields and checks catalog references. Unsupported transport/action/art requests appear in coverage, not fabricated runtime capabilities. Identical outputs are not rewritten.

Source draft format JourneyDNA-0.1 is developer-facing; the smaller structured chapter recipe adapter is dnaVersion 1. They are different authoring layers, not competing runtime schemas. Runtime remains journey schema v2. No remote inference, new dependencies, arbitrary book comprehension or film/video/PDF/EPUB adapters.

Module map: source-compiler → journey-dna → journey-engine + inventory validation → existing import UI → game-state/simulation → renderer/actor-art/visual-camp. cinematic wraps the single simulation tick for safe shelter eligibility and bounded journal; its same-page habitat only reads the live scene. Renderer and habitat never settle rewards. Existing desktop monkey is cosmetic, not a second traveler.

## Reproduce two source imports

Use Node >=20 from the existing runtime. Download the exact UTF-8 Project Gutenberg ebook 55 separately into ignored `work/oz.txt`; preserve its license and check jurisdiction before redistribution. Original title *The Wonderful Wizard of Oz*, L. Frank Baum, 1900; ebook updated 2024-12-29, retrieved 2026-10-10, https://www.gutenberg.org/ebooks/55. Public domain in USA according to Gutenberg; no blanket worldwide rights claim. The 1939 film's images, costumes, music and ruby slippers are excluded. No raw book text is committed.

From project root:

```sh
node outputs/source-compiler.cjs ingest work/oz.txt work/oz.draft.json outputs/authoring/oz-provenance.json
node outputs/source-compiler.cjs compile work/oz.draft.json outputs/oz-book-road.json
node outputs/source-compiler.cjs ingest outputs/authoring/tidekeeper.md work/tidekeeper.draft.json outputs/authoring/tidekeeper-provenance.json
node outputs/source-compiler.cjs compile work/tidekeeper.draft.json outputs/tidekeeper-road.json
npm test
```

Oz metadata selects chapters 1,3,8,11,16,24 in source order. Extraction, palettes, roles, encounter names and item planning are derived from selected text using explainable rules; chapter selection is explicitly curated. Six regions / 60 encounters target roughly 20–25 simulation minutes, depending on build/recovery. The original synopsis yields four regions / 40 encounters. Generated route and coverage files are committed; drafts/source stay in ignored work. Altering source changes the content seed and outputs; stale source hashes fail compilation. Developer edits selection in provenance `chapterSelection` and re-ingests. Import compiled JSON using Settings → ◇ Expeditions → Import. The Oz study is also preloaded: choose its name, then ➜ Leave/Continue. Existing completed routes and saves are never switched automatically.

## Art and gameplay

Two curated original compositions in `asset-recipes.json` bind reused shaft/cap/lens/wrap and band/prong/jewel families to shared hand/head anchors. `AcreRenderer.weapon/head` renders them in gear, travel and camp; both are real catalog definitions with bounded power and existing affixes/rarities. Recipes document scale/material/orientation/palette/emissive/pose compatibility. This is two implemented asset families, not arbitrary generative art. Missing categories produce coverage requests for manual review.

Attack windup/strike/recovery uses existing simulation attack timestamp, refined joint positions and a short fading contact arc; FX grant no damage/rewards. Reduced motion suppresses arcs/weather; focus profile reduces render frequency. Original background layers, night, light/reflections, close camp, tool eligibility and packing are retained. Camp variations are modest, not a full cinematic art overhaul.

One seeded nonfatal rain-delay event on eligible outdoor Oz steps uses a 180-sim-second cooldown, stable route/seed/cursor ID, saved eligibility key, one active episode and existing automatic shelter/recovery. No extra loot or damage. Pause/hidden obey existing fixed-step policy; manual Stay remains authoritative. Switching routes closes the episode without changing inventory. Settings has an off switch. Journal caps at 128, deduplicates IDs, logs encounters and one optional cross-world staff motif. No full replay or globally numbered achievement claim. Calendar, monotonic sim and future authored story-time/stranding contracts remain distinct in the Bible; extended incidents are future work.

## Preservation / cuts

No deployment URL, Chrome profile, service or projector configuration change. Private backup: `work/preservation-1791623309`, mode0700, hashed baseline deployed outputs, Profile1 Local Storage, service/projector configuration, logical validated game JSON and private workspace launcher (174 hashes checked). Live LevelDB file copying is best effort, not atomic or off-device backup. Native logical read-only comparison protects level21, bag150, overflow30, equipment/XP/route. Never restore raw LevelDB into running Chrome.

Baseline source: dcf5b50 (private main after safe fast-forward). For rollback, inspect it in a detached worktree, compare/copy only changed game files to outputs, remove the new scripts from HTML as part of that reviewed source rollback, then use the scoped Acre reload helper. Keep save/profile/services intact. Do not reset/clean/force-push. Private deployed-outputs checkpoint is an alternative byte-exact source recovery reference.

Priority cuts: no 3D/rotation, independent synced habitat window/owner service, AI/media adapters, broad art synthesis or extended stranding. Journey UI and portable camp are existing affordances; no bespoke movie-night cutscene. The island is a truthful live same-page projection, not a second playable game. Cosmetic monkey unchanged; no new multiwindow simulation claims.

## Verification

Seven suites: original camp/autonomy/restore/integration/appearance plus source compiler and cinematic event. Covers invalid inputs, deterministic source outputs and changes, catalog references, seeded event/reload/off/Pause/manual Stay, existing transactions and save compatibility. Browser release results and actual tiny captures remain private under work/cinematic-stage/work; final measurements and deployment outcome are appended below. Accelerated tick traversal is simulation verification, not elapsed unattended wall-clock play. Headless metrics are not physical projector/GPU certification.

### Verification limitations
Separate-window ownership/election and concurrent game-tab safety are not implemented: use only the existing owning game window. The same-page projection cannot split the state. Existing cosmetic pet has its own cosmetic timing only. Original brief's strict all-three synchronized native surfaces is intentionally not claimed under the documented priority cut. Initial source extraction is lexical, often misses implicit narrative roles and can label encounters awkwardly; manual editorial curation is required. Artifact descriptions/ending prose reuse some generic existing UI. No broad cinematic art overhaul, independent story calendar or published Steam package.

### Final disposable browser evidence
Actual rendered Chrome test on this Deck, headless with GPU disabled, 460×240 and 360×240: imported generated Oz JSON through the real file input under a unique proof ID, completed all six ordered stages in 1349.0 accelerated simulation seconds (~22.5 minutes), obtained silver staff via normal loot, equipped it, switched to Neon, saved and reloaded it unchanged. Open backpack advanced simulation; resized without page errors. Same-page habitat reflected the live camp. No page exceptions. Seven tests pass; private native v2 save validates with protected gear/XP/run fields byte-equivalent.

Short foreground rendering sample: 414 retained frames, p95 combined frame/update 1.10 ms, heap 13 MB; baseline sample 228 frames, p95 1.10 ms, heap 4 MB. Samples are short, independent heap snapshots with different accumulated state; no leak or GPU/CPU/battery conclusion. Physical projector, controller, audio, cold boot, 30-minute wall-clock soak and three simultaneous synced windows remain unverified.

Private captures: work/journey-dna-evidence/before-native.png, oz-travel.png, oz-fight.png, cross-world.png, camp.png, habitat.png, tiny-360.png, browser-results.json. They show actual disposable game rendering, not concept posters. No identifying workstation captures are committed.

### Native deployment verification
Scoped helper refreshed only the one existing Acre game window; it settled at x350/y470, 460×240. Read-only audit confirms one game, one Lootborne widget, one wall clock and one always-above monkey; both existing ChatGPT/Codex application windows remain present. The helper's broad unrelated-geometry comparison returned false (its dictionary includes moving cosmetic QML surfaces); strict equality is not claimed. No unrelated window was deliberately moved/closed and no application session was replaced. Five original hy300 services remain active, zero restarts. Post-refresh native logical comparison retains level21, inventory150/overflow30, equipment/XP/route. No live route selection/reset was performed.

The bundled environment exposes Node but not npm; all seven package.json test commands were executed directly with that Node runtime and passed. `npm test` remains the standard command for installations with npm. No new package manager was installed. Native deployed screenshot is private work/journey-dna-evidence/native-deployed.png.
