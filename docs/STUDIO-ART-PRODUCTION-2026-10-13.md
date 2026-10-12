# Studio Art Production — 13 October 2026

Status: corrected isolated Living Preview; partial art production, owner review required. No native deployment or merge to main. This pass continues `codex/living-v1-shell` from `374e035`, with recovery tag `studio-art-baseline-20261013`.

## Reference and actual scope

The exact P13 PNG was SHA-verified against `59afae70e2e20c410567923cfe2924e520a8f36bc5c365063020aa060986f655`. All twelve full-resolution supplementary references and the kit guidance were inspected. They inform construction, not fake background geometry. No reference artwork was uploaded externally. Tripo was not available through the tools; original Blender modeling was used without spending or external generation.

## Diagnosis and correction

- Water: baked world-up GLB coordinates plus the old `sin(y*9-time*8)` caused phase crests to advance upward. Vertical flow now uses `y*9+time*8`, so crest velocity is -8/9 m/s in model Y. Horizontal flow uses a separate normal-selected phase. Camera-dependent view-space emissive bands were removed. Falling spray and mist sit at the outlet/lower reach, with no large foreground fog sheet.
- Clothing: explicit LOD code hid belt/apron and beard at Glance. This suppression was removed. Curved original coat tails replace the block tails, attach to the actual pelvis, follow outfit color, and export in three material batches. They are rigid bone attachments, not cloth simulation or new inventory rewards.
- Atmosphere: the old cloud bank intersected the undercroft around y=-3 to -5.4. New depth-tested subdued cloud forms occupy the lower/distant layer around y=-9.8 and below. Mist is bounded near the waterfall foot. No alpha-host or wallpaper transparency was introduced.
- Assets: original tapered oak branches/roots, individually curved leaves, continuous asymmetric cliff strata, chipped ledges, scalloped roof shingles, leaded glazing, planted ceramics and a furnished workshop shell were authored in the same reproducible `.blend` pipeline. The workshop ceiling clears the descending stair; room cutaway removes only the relevant shell. Legacy rock columns covering the new cliff were removed.

## Preservation

Native port6090/Profile1 and its deployment were not replaced or reloaded. Existing preview port6099/profile has a separate private save/profile backup and is refreshed in place only after verification; no native save or fixture is imported into it. Existing room navigation, eight-stop home loop, legal paid repair, inventory/equipment and Cinder Orchard systems remain. No monitor, Sunshine/Moonlight, KWin or unrelated desktop service changes were made.

Private backup: `/home/deck/Documents/Codex/2026-10-09/so-we-ve-got-this-hy300/work/studio-art-preservation` (0700 directories/0600 files). Source tag is separate from runtime/profile backups. Logical save backup is reliable; live LevelDB copies are best effort hot copies, not transaction-consistent cold Chrome archives. Do not blindly restore those over a live profile.

## Recovery

Native remains the original recovery game. To examine the previous preview source without resetting the current branch, create a separate worktree at `studio-art-baseline-20261013`; point only the isolated preview server at that source if rollback is requested, then reload the single existing preview. Keep its current profile and origin, and do not import saved fixtures or older save backups. No destructive reset, force push, or main merge is part of recovery.

## Honest remaining weaknesses

This remains below the approved reference's artistic finish. The house/conifer silhouettes, lush foliage, convincing illuminated glass, material richness and traveler close detail need further production. Reflections are stylized highlights, not traced moving scene reflections. Water is shader-driven ribbons and spray, not fluid simulation. Some older scene props remain primitive-derived. Native transparent desktop presentation remains unresolved and was not revisited. Jeff alone decides art acceptance.

## Verification and evidence

Seventeen Node suites pass, including the accelerated 30-minute home routine. Hardware-browser regression covers reference island, avatar, life-day, functional art, contacts, world rules, memory inspector, haunted presentation, rig calibration and demo-forward. Additional tests verify six actual room renders, cooking hand contact, non-pausing Pack, repair + reload, single-owner lock, 210 camera operations across three sizes/two goals, and a complete disposable Cinder Orchard route. New final-asset regression checks three LODs with persistent apron meshes, a three-batch garment, actual downward spray positions, eight day/night orbit captures, three resizes and no shader errors. Older presentation tests now assert the new coat and hidden fallback; fishing fixtures explicitly disable the home routine; test helpers no longer close unrelated test pages.

Actual native-size BEFORE clip: 35.505 seconds/1036 frames. AFTER: 38.233 seconds/1067 frames. Both are 460×240 cropped content, original timestamp cadence, no speedup or rescaling; same disposable native-save copy, staged fictional night. The camera moves through front/side/low angles. Still gallery includes all three clothing zooms, day/night orbits, closed exterior and larger real-game room cutaway. The closed exterior is a paused staged home-camp pose, not a fake scene. Blender render and exact P13 reference appear beside actual gameplay.

Owner-accessible gallery: `/home/deck/Desktop/Oaken Path Studio Review/index.html`. Source GLB, Blender file, render and garment hashes agree with the generated manifest (version17). Evidence and reference pictures remain outside Git.

Final native preservation check: level23/150 bag/30 overflow; bag, overflow, equipped IDs, gear, appearance, imported journeys, progression and route all match. All253 initial backup hashes validate; native deployed files match byte-for-byte. Native window remains (350,433)460×240. Preview refresh verifies exactly one existing port6099 game and unchanged saved progression/items/equipment/imports. Desktop snapshot shows unrelated-window drift (5 removed,2 added,3 moved) during this long session; this pass issued no unrelated window reposition/close commands, and did not restore unknown windows over the user's current state.

Projector limitation: final check found Sunshine restarting (NRestarts270 at first check,277 later, transient active/activating state). Its configuration and integration units are unchanged; only rotating runtime logs differ. Four other inspected projector/monkey/web/display services remain active. Trusted receiver capture was unavailable. This is an observed streaming fault, not a verified end-to-end projector pass; no Sunshine repair/restart was attempted in this art assignment. Native gameplay/profile preservation is independently verified.

Private backup final manifest includes preview logical/profile copies, all permissions restricted to owner. GitHub repository visibility is PRIVATE. Tracked source credential-pattern scan found no candidates; this is not a claim of a complete historical security audit.

## Measured operation

The final600.105-second elapsed soak completed without page/shader errors, observed rest/walk/unpack/read/rise/sleep/maintain/fish/cook, and produced one legitimate fish while preserving bag, gear, appearance and camp site. The uncontended sample window200.804–489.803 seconds measured29.19 FPS, median rolling frame-p9535.3ms and CPU-p9514.7ms. Calls varied127–192 with room/activity cutaways. Later browser regressions shared the disposable browser and backgrounded the soak page: full-run rendering was15027 frames/600.105 seconds (~25.0FPS), and final rolling frame-p95 rose165.6ms. This is NOT a claim that the final rolling sample meets the smoothness target under concurrent test load. The first90-second screencast captured2577 frames (~28.63FPS), normal time. No native hardware receiver performance claim is made.

A concurrent test run encountered a save-roundtrip failure because the soak and persistence suite shared a disposable origin and both wrote test storage. Persistence regressions are rerun sequentially after the soak; native and live-preview profiles/origins were never involved. An earlier soak was interrupted by a test page-closing helper and is excluded from completion evidence.

Sequential final reruns passed all remaining browser suites, including the previously conflicting world-memory roundtrip. Final Node rerun passed17 suites. Final garment/water/orbit regression passed against the last Blender export. The completed90.874-second video is460×240,2578 encoded frames including the repeated final hold frame. No art-acceptance or Steam-ready claim is made.

Source changes are committed on `codex/living-v1-shell`; see the pass's descriptive commit and remote verification in the final return. Recovery tag `studio-art-baseline-20261013` points to374e035. Main is deliberately not merged or replaced. No outstanding source work should remain after the verified push.
