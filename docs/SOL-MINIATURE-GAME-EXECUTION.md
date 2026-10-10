# Oaken Path — Sol miniature-game execution

**Controlling implementation brief · 2026-10-10 · planning handoff**

Implement this brief in milestone order. It supersedes earlier visual experiments and rain-only proposals. The owner's latest explicit miniature-3D direction overrides historical 2D-only constraints in the Design Bible; retain the Bible's gameplay and preservation requirements. Do not repeat the broad design/review research. Make routine engineering decisions independently.

## 1. Verified starting point

Canonical private repository and deployment: `/home/deck/Documents/Codex/2026-10-09/so-we-ve-got-this-hy300`, `https://github.com/MooseCreekMedia/oaken-path.git`. `outputs/` is the live source, not the Design Studio handoff folder. In the desktop sandbox, the same-looking path can be a different mirror: inspect and operate on the host checkout deliberately.

This planning pass safely fast-forwarded clean `main` from runtime implementation `d84992e` to `187f091` (subsequent changes are documentation only). No game code, deployment, native save, or service was changed. Recheck HEAD and other active work before editing; these are observations, not permission to overwrite newer work.

Existing implementation includes automatic encounters/rewards, inventory/affixes, 88 item definitions, modular appearance recipes, Silver Road/Oz and Tidekeeper compiler demonstrations, camp activities, persistence, and seven test suites. See `docs/JOURNEY-DNA-IMPLEMENTATION-2026-10-10.md` for evidence and limitations. Its GPU-disabled Canvas benchmark is **not** a WebGL performance baseline.

Read-only desktop audit found one `Wayfarer’s Acre` window at 460×240, one Lootborne widget, one wall clock and one always-above Open Path Monkey. Do not create duplicate windows or infer that the game is absent because its title differs from Oaken Path. Preserve companion surfaces; this pass does not redesign the monkey or create another simulation for it.

Previous private checkpoint: `work/preservation-1791623309` (0700), with validated save/profile/deployment/configuration copies. The older `journey-dna-prepass-20261010` tag points to `dcf5b50`, **before** the current runtime: create a fresh checkpoint, do not use that tag as the current rollback target.

## 2. One rendering decision

Use **locally bundled Three.js/WebGL2**, one orthographic camera, actual continuous 3D terrain, and original pixel-sprite characters/foliage composed from existing art. This is explicitly 3D terrain with sprite characters, not a fully modeled 3D human and not the old whole Canvas scene pasted onto a plane.

Three.js supplies projection, geometry, depth and resource management more cheaply than writing a renderer or migrating to a new engine. Retain the authoritative simulation, HTML HUD, menus, inventory, compiler and save format. No Godot migration, remote CDN, second game engine or competing visual prototype.

Pin one tested version, retain its license and bundle all required imports locally (modern `three.module.js` may also need `three.core.js`). Prefer the existing build tools; do not convert the entire application to modules. Bootstrap the renderer before `game-ui.js` constructs it. WebGL2 capability must be checked on the actual Deck browser. Keep the existing Canvas renderer solely as an explicit recovery fallback; it does not satisfy this pass's visual acceptance.

Initial camera: fixed three-quarter view, about 20° horizontal yaw and 30° elevation, orthographic height around 5 world units. Traveler is roughly 1.5 units tall, reads at approximately 48–60 scene pixels while traveling, and remains near 40% of the window width. Tune once against native-size evidence, not an enlarged screenshot. Travel generally projects left-to-right. Camp makes one gentle approach to a closer, then stationary composition; no orbit or continuous cinematic camera motion.

The native 460×240 window currently leaves a 460×180 scene between existing controls. Keep controls usable. Use nearest-filtered pixel textures, no antialiasing, device pixel ratio capped at 1. At 360-pixel window width, change camera aspect and visible area rather than stretching the character. Expanded viewing must preserve proportions and pointer mapping.

Ground extends past the view, without floating-diorama edges. Use a bounded ring of terrain chunks, initially five to seven, a seeded centerline with gentle curves and continuous elevation, and shared boundary samples. Recycle only offscreen chunks. Distant silhouettes and fog supply scale. A restrained ambient/directional light, vertex palette variation, grounding shadows, sparse emissive accents and simple weather provide depth. No shadow-map/postprocessing stack initially. Reflections are optional after the world works; fake sparkle alone is not a reflection.

## 3. Actual source seams and ownership

Existing modules to reuse or extend:

| Module | Required treatment |
|---|---|
| `outputs/game-state.js` | Preserve state/actions/save ownership. Remove or defer its top-level `g = c.getContext('2d')`: this claims the canvas before WebGL can. Its departure path also contains hard-coded camp coordinates; route through the shared camp layout. |
| `outputs/game-ui.js` | Keep its sole animation loop, 0.1-second simulation ticks and render throttling. Replace the `AcreRenderer.create(c)` boundary with a renderer adapter; extend its snapshot and resize handling. Keep non-pausing panels responsive. |
| `outputs/simulation.js` | Preserve encounter timers, combat/rewards, recovery, retreat and automatic departure. Add only minimal presentation progress at the existing movement boundary, not a second simulation. |
| `outputs/renderer.js` | Retain reusable pixel drawing helpers and explicit legacy fallback. Replace stage-based static scenery as the primary renderer. Its four-step background-cache changes and time-based drift are not physical travel. |
| `outputs/visual-camp.js` | Stop its `AcreRenderer.create` monkeypatch for the new backend. It currently draws a separate 460-pixel camp around a 320-pixel travel renderer. Extract useful art; do not preserve the split scene ownership. |
| `outputs/camp-layout.js`, `outputs/camp-system.js` | One shared layout/path authority. Remove duplicated station/path coordinates from consumers; preserve task phases, timers and useful-result boundaries. |
| `outputs/actor-art.js`, `outputs/actor-poses.js` | Reuse body poses, actual equipped item recipes and emitters. Extend prop ownership and transitions; composite bounded actor textures rather than authoring a second equipment catalog. |
| `outputs/cinematic.js` | Preserve relevant integration; avoid its whole-canvas habitat copying as a second renderer. Route any retained close-view control into the same scene. Do not introduce GPU readback loops. |

Proposed new modules (not claimed to exist): `outputs/world-view.js` for the adapter/Three renderer; `outputs/world-layout.js` for deterministic terrain/camp geometry; `outputs/workshop.html` and `outputs/workshop.js` for the showroom. Split further only when genuinely necessary. Inspect current catalog/compiler APIs before wiring them; do not invent a parallel schema.

The adapter has `render(snapshot)`, `resize(width,height)` and `dispose()`. It owns scene resources, not gameplay. No `setAnimationLoop`, independent reward loop or hidden second simulation. Canvas fallback requires a fresh canvas/context; a canvas already claimed by 2D cannot simply become WebGL. Keep event bindings and resize references correct when replacing it.

## 4. Necessary contracts

### World and progress

World axes: X along the expedition, Y height, Z lateral depth. `samplePath(distance, runSeed)` returns position/tangent; `sampleGround(x,z,runSeed)` agrees at chunk boundaries. Stage changes blend palette/props along distance, not replace the entire world. Use the run's seed, including repeat-expedition suffix, not only the journey template seed.

Pass the renderer an immutable snapshot of run seed, cursor/state, pending encounter, authoritative travel progress, camp task/site, actual equipment/appearance, reward, weather/world time and animation intent. Interpolate previous/current presentation snapshots between simulation ticks; do not extrapolate through pauses, hidden-tab suspension or restoration.

A cursor-plus-timer formula alone is unsafe: manual camp interrupts travel; retreat clears the encounter without advancing the cursor; packing/reward reset timers. Add a small versioned presentation field per run containing physical distance, current leg cursor, leg progress and camp anchor. Increment distance only in the existing actual-travel branch; cap progress at that leg's endpoint. Hold position through encounters, rewards, camp, packing and retreat. A retry at an already reached endpoint uses a stationary ready/watch animation during the existing approach timer, rather than advancing twice or walking in place. Start a new leg only when the authoritative cursor advances. Repeat expedition initializes its own presentation seed/state.

For old saves, initialize deterministically from cursor/state: pending encounter is at the current leg endpoint; completed/reward states are at the completed endpoint; an ambiguous old camp starts at a stable cursor-derived anchor. Do not alter encounter resolution to repair scenery. Preserve all unknown fields. Validate finite/bounded fields and keep migration additive to existing version-2 saves. Tests must cover partial-travel camp → resume, death/retreat → retry, reward → next leg, reload in each phase and repeated routes.

### Character and combat

One actor compositor consumes actual resolved equipped items, appearance recipes, attachments, pose and prop ownership. In the current snapshot, the resolved `item`/`relic()` weapon is authoritative; do not assume a default catalog weapon or `s.gear.weapon` always equals it. Preview and gameplay use the same compositor.

Cache textures by appearance/equipment/pose, update only when the pose changes, and bound/evict caches. Anchor the actor plane at its feet; directional pose, step cadence and planted foot phase follow traveled distance. Grounding shadows and enemy placement must agree with terrain. Use existing attack anticipation/strike/recovery phases, brief hit reaction, tool-hand alignment and restrained item effects; visuals observe combat results, never issue extra attacks or rewards.

Support explicit `packMode: worn | carried | placed | hidden`. The current actor painter draws a dropped pack beside many poses; suppress that behavior when a scene-owned pack exists. Exactly one owner draws each pack/tool at a time. Equipment persists visibly between journey, combat and camp.

### Believable camp

Camp is a clearing beside the current road on the same generated terrain. Persist its anchor until departure; no reseed or disconnected background. Use one logical campsite layout mapped onto this world frame. Keeping bounded legacy logical coordinates is cheaper and safer than converting every saved task into arbitrary world coordinates.

The layout defines shelter bounds/door/berth, safe pack point, hearth exclusion radius, cooking/work surfaces, water edge and approach paths. `camp-system.js`, departure logic and rendering consume this layout. Current hard-coded paths through y=156 and entrance x=92 are duplicated and must not remain independent truths.

Use a small obstacle-aware waypoint graph, not a general navigation engine. Walk to the shelter, turn, remove/place the pack outside the fire radius, prepare the selected station, sustain the existing activity, finish deliberately, return/repack and leave. If a tent is available, sleep at its internal berth; use a readable cutaway/flap to show the sleeper. Without a tent, use the actual available bedroll. Do not grant gear merely for the illustration.

Map legacy saved task positions/path points into the new layout once, retaining action, phase, elapsed work and completion state. Never restart productive work or repeat its reward during migration. Preparation/finish animations fit existing task phases; appearance does not delay automatic departure indefinitely. Manual stay remains intentional, not a deadlock.

## 5. Execution order and scope budget

Approximately five hours is a planning envelope, not a guaranteed finish. Reserve the final hour for verification, preservation and delivery. Reduce embellishments before taking that hour.

1. **Checkpoint and live identification — ~20 minutes.** Read `AGENTS.md`, `docs/WORKFLOW.md`, `docs/RECOVERY.md`; inspect status/remotes/active work. Safely fetch/reconcile without overwriting others. Create a private recoverable checkpoint of current deployed files, validated save export, Chrome Profile 1 save storage and relevant service/display configuration. Record hashes/permissions and current runtime/Git commit. Capture native-size before evidence and a same-browser performance baseline. Do not restart Chrome or change projector settings.
2. **Continuous miniature world — ~80 minutes.** Bundle the renderer, establish the single adapter, terrain/path/progress/camera and shared pixel actor. Demonstrate actual movement across chunk and stage boundaries. **Gate:** a native-size moving capture must clearly show depth, continuous traversal, correct direction/ground contact and no finite island edge. If this fails, stop adding secondary features and solve it; a restyled static Canvas is not success.
3. **Acting, combat and campsite — ~65 minutes.** Shared terrain/camp layout, safe pack placement, tent sleeping, deliberate preparation/completion, existing battle timing and automatic return to travel. Preserve non-pausing menus. This milestone must demonstrate the coherent travel → encounter → reward → camp → recovery → continue loop.
4. **Equipment identity — ~25 minutes.** Verify representative helmet/armor/weapon/pack/trinket and attachments across walking, attacks and camp. Fix compositor mismatches. Do not enlarge the item catalog or rebalance the game.
5. **Minimal showroom — ~30 minutes.** Implement the bounded tool below. Reuse working components; do not build a content-management system.
6. **Verification/delivery — ~80 minutes including contingency.** Complete regression, GPU-capable native-browser checks, moving evidence, performance soak, recovery validation, scoped deployment, documentation, commit/push and remote verification. If earlier work overruns, cut optional work; do not silently omit this stage.

## 6. Smallest useful developer showroom

A separate page, no additional tiny-game toolbar. It does not import `game-state.js`, simulation or live save/autosave startup. Use disposable preview objects and one preview clock/canvas. Opening it must not alter native progress, issue companion commands or award loot.

- Browse every existing item definition and attachment, with slot/category filters, counts and honest labels for shared versus unique art.
- Equip preview combinations on the actual actor compositor; select walk, attack, cook and sleep. Inspect component recipe, palette, rarity and supported attachment/effect variations. Unsupported combinations are explicitly disabled, not silently rendered as a different item.
- Browse shipped journey palettes and load a compiled journey file for read-only inspection. Reuse existing validators/compiler contracts. Show provenance/coverage when provided.
- Expose the **existing** source-to-Journey-DNA workflow with accurate runnable commands and paths, plus compiled-file preview. Clearly label source compilation as the existing local developer CLI; do not pretend a JSON picker compiles books. No new browser text compiler, backend or ingestion format.

Do not instantiate a renderer per catalog tile or enumerate every equipment combination. Generate/cache small item thumbnails and reuse one animated preview.

## 7. Acceptance and evidence

Run all existing suites: `tests/appearance.cjs`, `autonomy.cjs`, `camp.cjs`, `cinematic.cjs`, `compiler.cjs`, `integration.cjs`, `restore.cjs`, using the repository's documented runtime invocation. Extend meaningful tests for changed contracts instead of snapshotting implementation details.

Required checks:

- An existing-save fixture retains level, inventory, actual item instances/attachments, equipped identity, imported journeys and reward state after migration/reload. Restore during travel, pending battle, productive camp and packing; no duplicated result.
- Deterministic terrain seams, continuous presentation progress, bounded chunk/texture counts, correct retry/manual-camp behavior and one simulation owner.
- Full autonomous loop and repeated accelerated cycles without deadlocks; menu open/close does not freeze activities. Keep accelerated simulation tests distinct from rendering/performance evidence.
- Pack is outside the hearth exclusion area; tent owner sleeps inside; stations/tool contact/pathing are credible; camp location and equipment survive transitions. Automatic departure works without manual intervention; manual stay is respected.
- Resize 460×240 → 360-wide → expanded → native without distortion, lost controls, context duplication or save changes.
- Isolated WebGL context-loss/recovery test: useful fallback/error state, no progress reset, duplicate loop or repeated rewards. Do not deliberately lose the live game's context.
- Showroom coverage matches actual catalogs and preview never writes the game save.

Capture before/after at actual 460×240 and a **normal-speed 60–90 second moving recording** showing continuous travel, readable battle and a campsite transition. Add short normal-speed captures for tent sleeping/pack placement and a terrain boundary if the full natural sequence does not fit. Controlled fixtures are allowed but must be labeled; do not label accelerated or manually staged scenes an uninterrupted natural run. Inspect recordings, not only screenshots. Keep workstation/profile material in private ignored `work/`, not GitHub. Commit only sanitized game-only evidence if useful and small.

Measure the same GPU-capable Deck browser before/after, not a `--disable-gpu` substitute. Target stable capped 30 fps in the tiny visible scene (existing focus policy may use 15); report observed frame-interval p50/p95, missed-frame share, CPU update/render-submit time, browser memory delta and `renderer.info` counts. CPU submission time is not GPU time. Initial budgets: under 80 draw calls, 20k triangles, 32 MB texture storage, no monotonically increasing resources during a 10-minute visible soak. These are engineering targets, not unmeasured claims. If frame pacing fails, first reduce decorative objects, texture updates, weather and effects; do not touch projector resolution or stream settings to conceal cost.

## 8. Preservation, delivery and priority cuts

Native save: Chrome Profile 1 at origin `http://127.0.0.1:6090`, key `oaken-path-v1`. Host profile storage: `~/.var/app/com.google.Chrome/config/google-chrome/Profile 1/Local Storage/leveldb`. Use validated game export/existing safe read-only backup procedures; never edit the live database. Git does not back up saves or workstation configuration.

Preserve Sunshine/Moonlight, the 1280×720 virtual monitor, existing user services, Codex/ChatGPT conversations and unrelated windows. Deployment must be reversible from the fresh checkpoint. Reload only the positively identified game window using the established scoped procedure after tests; no broad browser restart. Existing desktop audit can misclassify moving `Qml Runtime` companions as changed unrelated windows: inspect identity and task continuity, do not use position drift as grounds to close them.

Update the existing implementation report/current-state documentation with measured results, recovery path and limitations; do not create competing design bibles. Review the actual diff, exclude private saves/secrets/caches, commit intended code and docs, push to the existing private remote without force and verify remote SHA equals the delivered commit. If interrupted or blocked, preserve a clearly labeled recoverable branch and report exactly what is unverified; never deploy a failed visual gate as completed.

Cut in this order: reflections/weather flourishes → decorative wildlife/extra prop variety → extra showroom animation modes and convenience filters → optional animation variants. Keep actual terrain, continuous movement, believable camp, visible gear, essential showroom catalog/preview, save integrity and release checks. Do not add new journeys, multiplayer, markets, economy revisions, procedural character generation or unrelated AI infrastructure. If the central renderer cannot run safely on actual hardware, retain the previous deployment and report the blocker rather than start a second rendering experiment.

Final implementation return: implemented features, actual importer capability (unchanged versus extended), native moving evidence, tests, measured performance, save/deployment checkpoint, repo/branch/commit and verified push, partial/blocked criteria and next bounded pass.

## Technical references already checked

- [Three.js OrthographicCamera](https://threejs.org/docs/pages/OrthographicCamera.html): constant apparent scale supports tiny-window readability.
- [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html): current renderer requires WebGL2; use diagnostics and explicit resource ownership. Test actual browser capability.
- Existing source/release/recovery documents above are the implementation authority. Negative-review research supplies safeguards against over-clicking, unclear progression and poor performance, not a new feature list.

## Final execution prompt

Implement `docs/SOL-MINIATURE-GAME-EXECUTION.md` in milestone order in the existing private Oaken Path repository. Make routine decisions yourself. Deliver the single continuous miniature-3D world with convincing camp/acting and existing gameplay, then the bounded showroom. Preserve native saves, working companions, conversations, services and projector setup. Follow priority cuts, verify moving evidence at 460×240 and real Deck performance, then document, commit, push and verify the recoverable result. Report partial or blocked checks honestly; do not replace implementation with another assignment.
