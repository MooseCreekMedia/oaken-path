# P0.7 release — orbit, instruments and physical camp activity

Owner-authorized bounded pass from private main a07775a; source recovery tag `art-p07-baseline-20261011`. P0.6 owner feedback is direction approval, not final aesthetic acceptance. Stop after this pass for visual review.

## Delivered in the existing game

- True view-only 360-degree azimuth orbit with pitched inspection (−1.15 to +1.45 radians), pointer capture/cancel, left drag, Shift/middle pan, wheel zoom, Home/double-click recenter and arrow-key equivalent. Same projected source scene and entity/item IDs at every angle; no new simulation. Lower/backside is mostly the existing stone underside, not a fully inhabited second hemisphere. Objects physically occlude the traveler from some viewpoints; this is not an x-ray viewer.
- Full native 460×240 scene instead of losing 60 pixels to permanent health/toolbar strips. One small instrument hub opens an original hinged brass/teal drawer. Backpack, Continue, camp, activity/stats, settings and camera retain existing handlers. Atlas/equipment/home tools remain inside existing live panels. I toggles instruments, B backpack, J expeditions, H stats, Escape closes. User reduced motion and system reduced-motion suppress drawer transition. Low health, pause and recovery errors retain compact accessible warnings. Existing reward visuals remain. This is a small 2D mechanical drawer, not a full articulated 3D machine.
- The same metre-scale world projection scales house, person, pot, fire, rod, bed and pond together; no foreground-size traveler cheat. Sky/cloud sprites are deferred rather than slicing through the globe during orbit. Existing camp pond is clearer; real fishing uses one hand-anchored rod, hanging line and bobber aligned to water, not duplicated sprite props. Existing cooking has a centered pot over the real fire and bounded steam. Sleep remains inside the real P0.6 shelter. Outcomes still come only from existing camp actions; no renderer-issued food, XP or items.
- Three Blender-adapted **Kenney Mini Dungeon 2.0 CC0** props (pot, chair, barrel). Pack-specific page https://kenney.nl/assets/mini-dungeon and supplied License.txt were verified. Exact pack URL, source hashes, license snapshot, access date, scale, pivots, triangles, versions and adaptations are in `outputs/assets/curated/catalog.json`. Reproducible Blender script normalizes dimensions/materials. Only pot enters gameplay, and only with the existing pot tool; chair/barrel are isolated workshop candidates. No enormous pack, paid bundle or unverified license intake. `/asset-shelf.html` links from the existing workshop and loads no saves/simulation. See curated README for proportion/rig admission contract.

## Native floating-object gate — NOT a shipped replacement

An isolated Qt6 WebEngine host rendered the **actual existing world renderer** with alpha over a controlled colored desktop window, using a localhost authenticated read-only relay of sanitized existing-owner snapshots. It never loaded persistence, game-state or simulation and never wrote a save. Relay is loopback-only, checks origin/token, rejects concurrent owners, expires stale frames and removes its private session file on graceful exit. Inspector extrapolates visual clocks between 5Hz snapshots; this is a read-only inspector, not a second game or a full interactive owner.

However, zoom/background changes showed stale composited image trails. A clean two-background redraw proof was NOT achieved. Empty transparent pixels still have the ordinary rectangular native input region; compositor pass-through, neighboring-window hit tests, focus/minimize/recovery and aggregate sustained overlay performance have NOT passed. **Native transparent replacement is BLOCKED for this release.** CSS transparency is not cited as compositor proof. Failed/prototype desktop captures are retained privately and clearly distinguished from accepted game evidence. No alpha host, relay or new service is left enabled by deployment. Existing Chrome owner/window remains the safe fallback; its sky background is deliberately opaque.

Experimental `desktop-orb.qml` / `desktop-orb-bridge.py` are opt-in development artifacts, not launch defaults. Do not enable them in autostart. Next transparency work should isolate native redraw/input-region handling and prove two backgrounds plus real click-through before any owner replacement. Do not start another `/oaken-path.html` owner in Qt.

## Verification

Ten existing Node suites pass, with new orbit bounds/recenter tests. Coverage includes 1,800 simulated seconds, travel/encounter/reward/camp/packing, save validation/restore, 88-item catalog, source compiler, cross-world appearance, projection continuity, actual GLB door clearance and hand sockets. Python relay test passes loopback auth/origin rejection, single active owner, expiry and token cleanup.

Expanded real hardware-browser test passes: 3 view/save identity, >360° keyboard orbit, actual pointer pan, wheel/recenter, low-health mouse stats, keyboard instruments, live backpack, 360/460/920 resizing, reduced motion, save/reload, WebGL loss/recovery, model failure fallback and zero read-only inspector writes. No shader/page errors. All tests use disposable profiles/origins and validated native-save copies, never native progress.

Private evidence is `work/p07-evidence/`: native before/after desktop and 460×240 crops, 360-wide image, orbit sides, cooking/fishing/sleep views, model shelf, continuous normal-speed fixture video, results and logs. **The gameplay recording is an eligible-tool fixture:** copy of native save, fresh Oz route, water-enabled camp, rod/pot/flint/bedroll supplied and fishing/cooking counters reset for observation. Catch/meal/XP results are produced by real normal-speed simulation. This is not a claim these tools were earned in that footage or that native progress was reset. Sleep image is a labeled paused eligible-bedroll fixture. Actual native before/after preservation is verified separately.

Hardware timing and final deployment results are appended after their gates. No ten-minute thermal/soak, GPU-memory or uncoached owner playtest is claimed. Owner visual review is pending.

## Preservation / recovery

Canonical repo/deployment: `/home/deck/Documents/Codex/2026-10-09/so-we-ve-got-this-hy300`; private remote `https://github.com/MooseCreekMedia/oaken-path`. Feature `art-p07-20261011` reused existing history. `work/p07-preservation/` is 0700, with validated logical native JSON 0600, Profile 1 Local Storage best-effort copy, deployed outputs, KWin/Sunshine settings and five service fragments; hashes verified separately from Git. Evidence and all runtime files remain excluded from Git. These are local recovery backups, not off-device disaster recovery.

To recover P0.6 source, inspect a separate detached worktree at `art-p07-baseline-20261011`, preserve the current save, compare application files only and make a reviewed rollback commit. Refresh only the existing Acre window using the scoped helper; never overwrite live LevelDB, reset/clean Git, restore machine configs broadly or restart Chrome/Moonlight. Additional unreferenced curated GLBs may remain harmlessly. No service/display reconfiguration belongs to this pass.

## Remaining bounded work

Native alpha/input redraw gate; more detailed character articulation and face/back views; richer underside/far-side art; consistent hand stirring/casting animation beyond existing poses; automatic contextual instrument positioning; longer hardware watch and owner usability review. No new worlds, P1 life engine, marketplace or large art catalog was added.

## Final pre-deployment gates

Ten Node suites plus Python relay lifecycle/security test PASS. Expanded hardware browser tests PASS, no page/shader errors. Native-copy views, 360-wide presentation, eligible sleep fixture and three adapted shelf models load correctly.

Final normal-speed eligible-tool fixture run: 79.609 seconds, 1,194 captured frames; actual frame size 460×240 (checked before encoding). Captured time ~79.526 seconds. Camp, packing, travel, encounter and reward observed; fishing +5 and cooking +5 XP follow existing action completion. Recording shows actual drag orbit and live panel open/close. Native gear was not changed; fixture retains legacy charm. Earlier wrong-size/failed recordings are not release proof.

AMD Deck hardware ANGLE/WebGL2, p50 33.3ms/p95 33.9ms (~30fps), missed frame share 0.167%, render CPU p95 11.8ms. CPU cost is ~1.3ms above P0.6 and below the 15ms cut gate; not claimed as a performance improvement. Final travel sample 23 calls / 17,874 triangles / 10 textures / 68 geometries, ~27.3MB JS heap. Camp has more geometry than this final travel sample. Optional native alpha prototype earlier reached ~12.3ms CPU p95 by itself; aggregate sustained overlay performance was not validated and it remains disabled. No ten-minute/thermal test claimed.

## Final native deployment and stream proof

Source implementation b8cc78e was fast-forwarded into the original deployment and only the existing Acre app was refreshed. One owned Profile 1 window remains at (350,470), 460×240. Scoped desktop audit reports unrelated geometry unchanged. Real native captures show the new quiet presentation; a fresh serial-verified Android receiver screenshot shows the refreshed scene through Moonlight, including close traveler/fire, monkey, clock and Lootborne. Native view/camera may differ between captures; these are live observations, not matched fixed-camera marketing shots.

Private native comparison: bag, overflow, gear, equipped item and imported journeys EXACT; level 23, 150 bag/30 overflow, XP nondecreasing. All 208 backup hashes validate; parent 0700, logical JSON 0600. KWin rules/output config and five service units are byte-identical. Sunshine/display/wall-web/monkey/autoconnect all active, Sunshine restarts zero. Original Chrome profile and projector resolution unchanged. No overlay session file, alpha host, test backdrop or relay remains enabled.

Final encoded proof `work/p07-evidence/p07-fixture-gameplay-460x240.webm` verifies 460×240, 79.56 seconds. `p07-before-after.png` distinguishes actual native before/after from eligible-tool fixture views. Earlier wrong-size video and failed alpha trials are explicitly not release evidence. Runtime evidence, saves and environment backups are private/local, not committed. Recovery tag art-p07-baseline-20261011 and implementation feature branch were pushed; final main/feature equality is verified in the completion response. Stop for owner visual review.
