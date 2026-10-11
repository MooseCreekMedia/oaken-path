# P1.1 — integrated home-life demo

Alder, 12 October 2026. Owner-pasted controlling brief is preserved in NEXT-CODEX-ASSIGNMENT-P11-INTEGRATED-DEMO-2026-10-12.md. Baseline7649821, branch codex/demo-p11. One existing renderer/simulation, no asset pack, no source compiler rewrite or economy replacement. **Engineering delivery is not owner artistic acceptance.**

## Implemented

- Wider medium framing (7.4m view span), existing close/globe presets, wheel/orbit/recenter. The far chair/traveler frame reaches its intended storybook scale sooner outside the shelter doorway. Rigid anchors, source-coordinate paths and single simulation remain unchanged.
- Corrected asynchronous rig normalization: prior world-space bounds included the already-scaled presentation parent, making final anatomy depend on asset-load timing/view. Calibration now samples the animated torso in character-local space (0.50m target; sampled head/pelvis vertical distance about0.48m vs0.13m before). This is actual body scale, not a label or hidden zoom change.
- Stronger five-band faceted character lighting on the same actual skinned rig; saved skin, hair and equipment retained. Original reach overlays for cook/fire/maintenance/read/pet; hearth activities turn toward the actual hearth. A visible ladle joins the real hand socket to the pot area. This is a stylized existing rig, **not newly produced eight-direction final character art**.
- Journal reading: walk to the actual rest station, settle, hold a modeled open journal, sustain24 seconds, recover energy using existing relaxing-task rules, deliberately rise and leave. The journal is personal presentation, not a newly granted loot item. Persistence validates the new read action; no free XP/items/materials. Quiet no-tool fallback now deliberately progresses read→pet→rest; flint adds fire. Productive tool-gated tasks retain priority and original exactly-once settlements. The optional existing life-day director also has the hobby fallback.
- Companion follows a bounded54-second source-coordinate route, approaches the traveler for pet time, and adds a little inspecting/hopping motion and original limb accents. No independent creature simulation/save writer. Separate desktop monkey process/configuration unchanged.
- Original streamed waterfall streak texture, connected existing outlet, lily pads, existing fish water rings; wind strength responds to deterministic weather. Spring/summer/autumn/winter ground palette, bounded display-only rainfall/snowfall(144/96 points), far clouds and12 gentle firefly points. All consume owner-supplied time/weather and do not write saves or erase persistent paths. Calmer motion removes precipitation motion and stops companion roaming.
- Cohesive dark field instruments with directly reachable Pack/Continue/Camp/View/Recenter, contextual intention/reason and progress, equipped relic icon, optional folding settings drawer. Existing live menus keep the world running. Existing route name/waypoint context is exposed; no new map or journeys.

## Partial / cut honestly

Native per-pixel compositor transparency remains **blocked** by earlier compositor redraw/input issues. Current Chrome app is still an opaque rectangular host; the darker gallery backdrop is not claimed as alpha or wallpaper matching. No experimental host or streaming configuration was touched. This is not final Howl-style mechanical UI or finished pixel-character production.

Only water-eligible camps display the pond/fishing. The actual preserved native campsite currently lacks water; staged test fixtures explicitly enable water/tools to demonstrate the existing valid fishing/cooking loop, never modify native ownership or geography. No outhouse, new home geometry, visitors/spacecraft, snow accumulation, frost physics, seasonal ecology, new loot ecosystem, hunger/morale simulation or generalized furniture navigation. Existing energy/HP/resource motivations and status are exposed rather than inventing meaningless need bars. Sleep/interior and some non-blade equipment still need art/contact refinement. Paths persist through the unchanged P1.0 owner system; no mature test trail was imported into live progress.

## Architecture / rights

New living-atmosphere.js is a bounded renderer helper: no storage, timers, rewards, or independent time. Journal/ladle/pads/clouds/weather textures and UI are original procedural authored code; no new third-party downloads/licenses. Existing Quaternius game-embedded restrictions and provenance remain unchanged. Existing88 item definitions and Journey DNA untouched. Medium camera controls remain view-only; no mesh or window changes in the read-only inspector ownership contract.

## Verification

Final test/evidence, performance and native preservation results appended after execution. Evidence is private work/p11-evidence; source includes no runtime saves, captures or credentials. Native-sized actual gameplay, not isolated mockup, is the visual evidence. Fixture weather/time/eligible tool staging is labeled separately from native preservation proof.

## Preservation and recovery

Canonical repository: /home/deck/Documents/Codex/2026-10-09/so-we-ve-got-this-hy300, private MooseCreekMedia/oaken-path. Recovery tag demo-p11-baseline-20261012 points to7649821 (P1.0 runtime). Private work/p11-preservation under0700 holds253 hashed files, deployed outputs, logical native-before save, best-effort live Profile1 Local Storage/preferences/sessions, Sunshine/KWin and unit files; files0600. A live database copy is best effort, not an atomic backup, and this is local protection, not off-device disaster recovery.

For source rollback, create a detached worktree at the baseline tag, review only this pass's source diff and deliberately revert as a new commit. Preserve current saves and all optional P1.0 fields. Before older code reads a saved read activity, normalize **only that task** to rest through a reviewed migration; do not import an old save or replace the running browser database. No rollback was performed. Never restore machine configuration or broadly restart Chrome/Sunshine/Moonlight to change game art.

## Next bounded pass

Owner review at460×240 first. Select one visual weakness from actual footage: character silhouette/seat readability, one shore composition, or native alpha host in a separate proven integration pass. Do not pile more systems onto unaccepted art.

## Final technical/visual evidence

15 Node suites pass (14 prior plus four-minute no-tool activity/energy/no-phantom-reward coverage). Hardware browser suites pass skinned LOD, all-day home/outing, functional gameplay/menus/resize/graphics recovery, physical rest/pelvis/feet, actual0/5/20-trip saved paths and zero-write inspector. New integrated browser test passes direct controls, actual read contact in all views, read save/reload with unchanged inventory, deterministic rain/snow/clear and reduced motion. A delayed1.5-second GLB load at a different initial camera produces identical model scale0.756305694 and0.50m actual torso length. This guards the asynchronous parent-scale bug rather than merely checking a constant in source.

Native460×240 reading silhouettes: Watch124px, Inspect187px, Glance93px against120px globe(~0.78). The same saved character, task, gear and source foot are used. Continuous125.038-second normal-speed hardware gameplay recorded3,731 render frames(about29.84 FPS), frame p50=33.3ms/p95=34ms, missed-frame share0.22%, final render CPU p95=5ms,119 draw calls/121,744 triangles/23 textures/121 geometries, no context loss or browser errors. Recording JPEG sampling is about6fps, with original real elapsed durations preserved in the video; it is not60fps capture. Backend AMD Custom GPU0405(radeonsi vangogh ACO), not software-rendered art.

The footage uses a disposable profile and a copy of the native save with explicitly staged water/tools/fish/meal stock; it demonstrates existing valid fish→cook→harvest→fire→read and approach/finish transitions, not native inventory grants or organic multiday progress. The continuous video includes actual wheel zoom, live pack open/close, orbit and recenter. Before/after sheet labels different watch framing; additional same-activity globe/inspect and three weather captures exist. Prior pre-calibration footage is excluded from final evidence.

Private evidence: work/p11-evidence/p11-before-after.png, p11-gameplay.webm, p11-accepted-watch/inspect/glance.png, p11-weather-rain/snow/clear.png, JSON and test logs. These are actual game captures, not concept artwork or a second mockup. No claim of owner visual approval.

## Native deployment and final preservation

Canonical main fast-forwarded to the verified implementation commit2a8c0e6; only the existing Profile1 Acre app was gracefully refreshed. Exactly one Acre window remains at460×240, position(350,470). A fresh trusted receiver screenshot confirms the actual refreshed game, Lootborne and clock on the streamed virtual display. Separate desktop monkey was not visible in this screenshot; its surface service is active, and its configuration/code was not modified, so full visible monkey behavior is not newly verified.

Post-refresh native bag, overflow, equipped items, gear, appearance, level and imported journeys exactly match the immediate pre-refresh logical snapshot. No native save staging/import/reset. All253 initial private backup hashes validate; a final259-file private manifest includes the new logical/window evidence. All19 protected Sunshine/KWin/unit files remain byte-identical. Sunshine remains active with NRestarts=1 (unchanged); wall-web, display, autoconnect and monkey-surfaces remain active. Own disposable test browser and6097/6098 servers were stopped; native6090 and existing services were untouched.

The refresh helper's unrelatedGeometryUnchanged=false was investigated: one transient unnamed82.5×31.5 popup disappeared; no surviving unrelated window moved and none was closed by the refresh script. Raw snapshots remain private. Final encoded footage is460×240,124.8 seconds (125.038-second source capture); warm render CPU p95 peaks6ms and warm frame p95 peaks37ms. Heap range28.0–90.77MB over this short run is not a leak endurance proof.

Recovery remains the baseline tag and private work/p11-preservation. Current read activity requires the narrow read→rest compatibility migration before older code, as described above. Final source/document commit and remote equality are verified at release; see Git history for the exact final documentation SHA.
