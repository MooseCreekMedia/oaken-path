# Living V1 checkpoint — 12 October 2026

**PARTIAL implementation, not V1 release-ready or artistically accepted.** This extends P1.5 on `codex/living-v1-shell`. Native P1.2 remains installed unchanged. The current owner's Living V1 order supersedes P1.5's historical preview prohibition. Latest integrated main documentation: `3c8718974c740f2eca748eac0ddfe36a75b2cf3a`; recovery tag `living-v1-baseline-20261012` points to the pre-implementation merge.

## Implemented

- Editable original Blender house with connected entrance, furnished kitchen/conservatory, real loft bed/study, stairs, hollow cellar and service bridge toward the undercroft workshop. Front and side glass look into actual rooms; loft gable has an actual circular opening. Rear hatch is visibly sealed, not a promised accessible room. Dock has a modest open-front shed/tackle bench.
- Runtime room-dependent cutaways, constrained authored 3D navigation and a sustained eight-stop home routine: prepare, walk, work, finish. Same existing 10Hz simulation; no second life timer. Named node/room identities are exported from a checked JSON contract into Blender manifest. This is an extension seam, not a general Living DNA engine.
- Existing tool eligibility and camp result transactions reused. Pond access becomes persistent only after actual arrival; dry native campsite data is not relabeled as water. Three wood and two scrap purchase a single persistent visible pond-feeder regulator. No XP, items or currency are injected by that transaction.
- Cooking hands use world-space contact targets. Sleep placement is aligned against the actual skinned bounds and mattress. Other activity clips and gear remain the existing implementation; they are not newly authored premium animations.
- Original copper Wayline gate opens the existing journey chooser. **Cinder Orchard** is compiled from original Markdown with the existing source-to-Journey-DNA compiler; prose, provenance, draft, compiled route and coverage are checked in. Existing travel/encounters/combat/rewards remain the actual mechanics. A new bespoke expedition/repair quest presentation is NOT complete.
- Closed instrument controls hide the old quick buttons, reducing clutter. Default world framing is closer. Vegetation wind displaces vertices rather than rotating whole trees around the origin.
- Isolated live preview on loopback6099, its own Chrome profile and storage; native6090/Profile1 untouched. Preview uses an exclusive Web Lock to prevent duplicate simulation/save writers. Launcher reuses an existing preview page. Clear preview label and desktop shortcut.

## Preview and ownership

Run `python3 outputs/launch-living-preview.py` on the Deck host. Desktop shortcut: `~/Desktop/Oaken Path Living Preview.desktop`. Preview URL: `http://127.0.0.1:6099/oaken-path.html?living-preview`. Profile: `~/.var/app/com.google.Chrome/config/oaken-living-preview/Default`. The preview was initialized from a private read-only copy of the actual level23/150-item native save; its subsequent progress is separate. Never import its save back into native as routine recovery.

Open instruments with the small corner gear. Settings contains **Live in the house** and the paid **Repair pond feeder**. Camp remains the existing game mode; this optional home routine only overrides its activity selection while enabled. The journey icon opens destinations; choosing an original compiled route uses existing expedition mechanics. There is no new complete quest UI or production tutorial.

The running source is this feature worktree, not canonical `outputs/`. Host unit `oaken-living-preview-web.service` serves it. No native deployment replacement, main merge or projector configuration change is included.

## Art and functional limitations

The original P13 image was verified by SHA256 `59afae70e2e20c410567923cfe2924e520a8f36bc5c365063020aa060986f655`. The supplementary reference ZIP is absent; no substitute was used. Current geometry/materials still fall substantially short of premium reference fidelity. House/rooms are a functional shell; general collision, arbitrary object approach, all windows/doors and complete navigable undercroft are unfinished. Authored route guidance is not a general navigation mesh. Some transitions/cutaway changes and poses still need refinement. Lamp glow and pond glints are not physically accurate moving reflections.

Endless Song audio ingestion/opt-in controls and meaningful media-shaped world generation are **NOT implemented**. Stable optional fields and named anchors do not constitute that system. Desktop compositor alpha/click-through remains blocked and was not revisited. Large premium asset production, persistent ecology and full long-term personality remain future work. This checkpoint must not be labeled a finished V1 or Steam release.

## Preservation and recovery

Private baseline: canonical project `work/living-v1-preservation`, with hashed deployed source, logical save, best-effort hot Chrome storage/session copy, integration configuration and window snapshot. Permissions0700 directories/0600 files. A hot browser-profile copy is supplementary recovery evidence, not a guaranteed transactional full-profile image. Save copies and evidence are excluded from GitHub.

Native rollback is unnecessary: installed source/Profile1 were never replaced. Close only **Oaken Path — Living Preview** to stop its simulation; optionally `systemctl --user stop oaken-living-preview-web.service` stops only its web server. Do not stop Sunshine/Moonlight/native units. For source rollback, create a separate checkout at `living-v1-baseline-20261012`; do not reset a dirty checkout or overwrite native deployment. Preserve the separate preview profile first if reverting source. Runtime saves require independent backup; Git is not a save backup.

## Precise next work

Review the visible preview's art first. Rework materials/architecture/organic island craftsmanship and correct remaining body/tool/contact issues against actual screenshots before adding feature volume. Then complete coherent expedition/return presentation and implement the required privacy-first Endless Song path as a separately verified subsystem. Missing reference ZIP remains unavailable. No automatic claim of artistic acceptance.

## Verification measurements

Disposable copied-save autonomous run: 600.04 real seconds, 17,932 rendered frames (~29.89 FPS), final rolling frame-interval p95 34.6ms, render CPU p95 12.1ms, missed-frame share1.28%, 170 draw calls/155,786 triangles, JS heap48.8–119.8MB. Actual hardware WebGL2; a separate visible preview was also open during part of this run. These are observed local conditions, not a guarantee on all hardware. No recorded page/shader errors or context loss. Nine activity states included walking, sleep, cooking and fishing; fishing yielded two fish using owned tools. Bag/gear/appearance and campsite identity remained unchanged on that copied save. 90 seconds captured in2,683 CDP frames (~29.81 capture FPS); exported at actual timestamps, cropped to the true460×240 viewport without scaling or speed change. Raw CDP surface includes extra empty browser area; that area is excluded from the delivered clip.

Private preservation verification: 255 initial baseline hashes valid; final259-file manifest created. Installed source unchanged, logical inventory/overflow/equipment/appearance/progression/journeys/route unchanged. Native remains one460×240 window at(350,433); no unrelated window was removed or repositioned. Preview/helper windows were added intentionally. Sunshine, wall-web, display, autoconnect and monkey-surfaces active; configuration files byte-identical. ADB receiver was initially unavailable. Final trusted-serial capture succeeded and shows the preserved native game beside the new isolated preview, with Lootborne and clock still visible; no receiver or streaming setting was changed. Existing Sunshine restart count1 was observed, not caused by a service restart in this pass.

Evidence is provided separately on the Desktop, not committed to Git; staged room screenshots and fictional night are explicitly labeled. Native progress was not staged.

Final regressions:17 Node suites PASS (including home graph/30 accelerated minutes/save migration); ten existing hardware browser suites PASS; connected-home browser PASS (six staged room renders, kitchen hand distance<0.12m, non-pausing Pack, paid repair/reload, duplicate owner lock); camera PASS210 operations/three window sizes/two goals. The final mattress-bounds alignment was checked by the post-fix room suite and fresh screenshot; the600-second recording predates that small alignment correction, so it is not evidence of that final sleeping pose. Original imported Cinder Orchard route uses the existing compiler, not a second engine.

Visible preview verified460×240 at(815,433), one preview writer, level23/bag150/overflow30. Its paid regulator repair reduced wood58→55 and scrap48→46; this occurred only in the isolated preview save. Native remains at(350,433). Desktop evidence folder: `~/Desktop/Oaken Path Living Preview Evidence`.

Cinder Orchard disposable accelerated end-to-end check: completed in7,456 simulation ticks;8 kills,399 legitimate XP,20 recorded reward transactions. All pre-existing owned item IDs remained in bag/overflow, gear/appearance unchanged, final save validated. This is a deterministic integration check, not normal-speed journey footage or native progress.

Final receiver evidence: `receiver-after.png`, captured from verified Android serial `t950s4d414838363413102701`. This proves the streamed desktop showed both game windows at capture time; it does not verify audio or all monkey behaviors. Native source/save/configuration were checked again unchanged.
