# TCL TV review pass — 13 October 2026

**Implemented and presented on the physical TCL; artistic acceptance remains the owner's decision.**

Baseline `codex/living-v1-shell` @ `37d2927`; consulted latest main `ab61546` AGENTS, Product Manifest, Living V1 ledger §3L and Issue12. No merge of unrelated main changes, new gameplay or projector work.

## Actual hardware and windows

Read-only DRM EDID identifies vendor **TCL**, descriptor MT5531, connector **DP-1**. KScreen reports enabled 1920×1080@60, scale1, desktop rectangle (0,720,1920,1080). Physical Deck eDP-1 is (1920,720,1280,800). Separate Virtual-HY300 remains1280×720 at(0,0), untouched; projector is off and no streaming diagnosis/restart was performed.

At initial inspection **neither game window was open**; CDP9238 was unavailable and no existing 6099 browser process/window was found. Native6090/Profile1 remained closed. Reopened only the existing isolated Living Preview profile at6099 through its existing duplicate-guarded launcher, keeping the original persistent store. Level23,150 bag,30 overflow and equipment/imports were present. No test profile, fixture import, backup restore, native app reload or second authoritative preview was created.

## Changes and use

- Existing companion helper identifies a currently connected TCL by EDID for every Show command, then matches its enabled KWin screen name. Missing, ambiguous or disabled TV refuses the move; no monitor configuration commands are issued.
- **Desktop: `Oaken Path — Show on TCL`** (`outputs/show-companion.py tcl`). Reuses/restores the existing one preview, then covers exactly the physical TCL rectangle with the frameless game.
- **Desktop: `Oaken Path — Return to Mini`** (`outputs/show-companion.py mini`). Same session/save returns to remembered small Deck placement/pin; if the former mini was on the virtual HY300 or an unavailable/off-screen location, chooses a safe460×240 position on physical eDP-1, (1960,780) on this layout.
- These two actions also appear under the existing Companion petal. No extra permanent toolbar or dashboard. Four petals remain interaction-only, with larger TV-scale controls.
- Existing ResizeObserver creates an actual1920×1080 WebGL buffer on TV. Whole-world framing and independent model geometry are reused; no stretched460px screenshot. Resizing between mini/TV recenters the world. Detailed user camera orbit/zoom remains available; previous mini camera transform is not restored (geometry/pin are preserved).
- Private `~/.local/state/oaken-companion/tv-mode.json` keeps TV mode and prior mini geometry separate, so periodic TV snapshots do not overwrite mini placement. Existing geometry file remains private. Always-on-top applies only to this exact one Chrome preview window.
- Honest opaque backdrop remains. No transparency experiments, new services beyond the already-existing companion helper, new dependencies or changes to simulation/items/Journey DNA.

## Verification

- Real UI roundtrip: mini460×240 → TCL1920×1080, same unique page and one preview writer. Native TV buffer independently checked at1920×1080. Saved inventory/overflow/equipped gear/appearance/imported journeys/progression compared equal across the full roundtrip and recording.
- 30-second real live1080p run/recording: **29.79 FPS**, frame interval P95 **33.6ms**, renderer CPU P95 **11.1ms**,179draw calls/176,414triangles; no context loss. Simulation advanced31 seconds without pause/deadlock. Traveler body measured57×103pixels at the sampled activity; physical occlusion inside the house remains possible and is inspectable.
- Actual KDE compositor full-desktop capture cropped to the verified DP-1 rectangle proves the live window occupies the physical TCL output. This is monitor capture, not only a browser screenshot. User camera orbit/zoom changed after the fit test; compositor image shows that interactive view, while `tcl-final.png` and video show the fitted whole world. No claim of an external camera photo or owner artistic approval.
- 17 Node suites passed. Four launcher regression tests passed. EDID unit test verifies exact TCL connector plus missing/disconnected/ambiguous refusal. Actual TV UI integration verified; guarded reusable `tests/browser-tcl-review.cjs` requires explicit `OAKEN_TCL_REVIEW=1` because it moves the real existing companion. No test fixture is imported by it.
- Native Profile1 storage: all10 copied LevelDB files remained byte-identical. The old log-only logical extractor could not find the compacted native record, so no new native JSON equivalence claim is made; private raw backup and prior logical checkpoints remain available. Preview logical state was exported and compared; no native save write was performed.
- No output resolution/position/rotation/scaling changes issued. KWin's persisted settings recorded an observed brightness change from0 to0.27 during this pass; this code does not set brightness and it was left alone. Other persisted display fields compare equal. No unrelated window was selected, closed or repositioned by these controls.

## Evidence and preservation

User review folder: `~/Desktop/Oaken Path TCL Review/`: fitted `tcl-final.png`, interactive `tcl-compositor.png`, menu/mini captures and continuous normal-speed1920×1080 `tcl-normal-speed.mp4`. Full private evidence under canonical project `work/tcl-tv-evidence/`. Not committed to Git.

Private `work/tcl-tv-preservation/` contains pre-pass native and preview storage/preferences/sessions, companion source/config checkpoints, display config, fresh logical preview state and a validated SHA256 manifest under0700/0600. Hot profile copies are best effort rather than atomic exports; native bytes were additionally compared after the pass. No destructive restore. Source checkpoint `tcl-tv-baseline-20261013` at37d2927. To undo presentation, use Return to Mini; for source rollback inspect the baseline in a separate worktree and revert only this pass's source changes as a new commit. Do not import old saves or replace browser databases. No projector/native deployment rollback is necessary because neither was modified.

## Remaining limits

True desktop alpha is still blocked and not pursued. Art still requires owner review. TV disconnect cannot relocate a vanished display until Return to Mini is invoked; that action explicitly targets the connected physical Deck screen. Camera resets to whole-world fit on size-mode transitions rather than saving prior camera transforms. Physical TV visibility is evidenced by EDID/KWin/compositor and live rendering, with final eyes-on verdict reserved for Jeff. Stop here; no additional gameplay/art pass is authorized by this delivery.
