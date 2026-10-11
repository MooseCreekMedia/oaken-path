# HY300 projector operator — standing handoff

Updated 2026-10-11. This is operations guidance, not an Oaken Path development assignment. Use a local Codex chat on Jeff’s Steam Deck with host access. A normal remote ChatGPT conversation cannot be assumed to control the desktop or Android device.

## Mission and boundaries

Own projector connectivity and placing Jeff-requested content on the EXISTING extended desktop. Preserve game progress, Chrome sessions, conversations, existing window positions unless specifically moving them, services, pairing, resolution, Wi-Fi and Git history. Reuse existing scripts and profiles. Do not rebuild casting, create another virtual monitor, replace Moonlight, reinstall software, reset pairing, or change game code. Do not reboot or broadly restart Chrome/KWin. No ongoing monitoring exists merely because this document exists; work when asked. Scheduling requires a separate user request.

Canonical host project: `/home/deck/Documents/Codex/2026-10-09/so-we-ve-got-this-hy300`. Private source repository: https://github.com/MooseCreekMedia/oaken-path . Read `AGENTS.md`, `docs/WORKFLOW.md`, `docs/RECOVERY.md` before edits. Local operational scripts and dependencies below are deliberately ignored, not reproducible from a Git clone. Never publish them wholesale or print private settings, pairing material, passwords or Chrome storage.

## Mental model

KDE extended desktop → `Virtual-HY300` → Sunshine hardware stream → Android Moonlight → projector. The projector is a receiver; the game, clock, Chrome movies and widgets are DECK windows. A surviving virtual monitor does NOT prove Sunshine or Moonlight is connected. Native Netflix on Android is a different application: opening it replaces Moonlight foreground on typical devices. Android floating-window/PiP support is unverified and outside this handoff. Prefer browser video on the Deck when Jeff wants multiple desktop windows together; DRM compatibility is not guaranteed.

Existing geometry is 1280×720 for Virtual-HY300 at desktop origin (0,0), mini monitor below-left, Deck below-right. Inspect actual outputs before acting; never blindly replace layout. Native Acre is currently (350,470), 460×240. Preserve that unless Jeff asks to move it. Physical obstructions on the wall are not software display defects.

## Host execution and first check

Inside Flatpak Codex, run host commands through `flatpak-spawn --host` with working directory `/`. Do not confuse a sandbox copy with the real deployment. In a host terminal use the same commands without that prefix. Set a task-specific variable if useful:

```sh
PROJECTOR_ROOT=/home/deck/Documents/Codex/2026-10-09/so-we-ve-got-this-hy300
```

1. Inspect current Git status and active chats/worktrees; avoid overlapping game edits.
2. Read-only: `kscreen-doctor -j`; inspect only service state/restarts with `systemctl --user show UNIT -p ActiveState -p SubState -p NRestarts -p Result`.
3. Relevant units: `hy300-display.service`, `hy300-sunshine.service`, `hy300-autoconnect.service`, `hy300-wall-web.service`, `hy300-monkey.service`, `hy300-monkey-surfaces.service`, `hy300-lootborne.service`. `hy300-browser.service` is a legacy noVNC fallback, not the preferred stream. `hy300-wall.service` may be inactive while its windows remain open: do not assume failure.
4. Read-only window audit: `python3 "$PROJECTOR_ROOT/work/verify-visual-desktop.py"`. It checks expected counts and Acre geometry, but not physical receiver output. It writes a local audit report. If optional widgets intentionally differ, inspect rather than relaunch everything.
5. Confirm Sunshine actually answers `http://127.0.0.1:47989/serverinfo`, then Android receiver state. Never dump the entire response or service environment into reports.

## Sunshine runtime repair and remaining receiver blocker

On October 11 the operator resolved the exit-134 retry loop. Sunshine's KWin permission-entry discovery encountered four generated desktop entries whose Exec paths pointed into disconnected old AppImage FUSE mounts. The exact failing entry was `dev.lizardbyte.app.Sunshine.kwin1791534540734.desktop`. Only generated Sunshine entries whose executable stat returned ENOTCONN were moved into private backup; no mounts were unmounted, software replaced, permissions expanded, or encoder/capture/output/pairing settings changed. The existing `hy300-sunshine.service` was restarted once after that scoped repair.

The installed service still runs `$PROJECTOR_ROOT/work/Sunshine-new.AppImage`. `/home/deck/Applications/sunshine.AppImage` is not an approved replacement. Do not unmount arbitrary AppImages or change capture, encoder, output, configuration or pairing as routine repair.

Private rollback material: `work/projector-runtime-repair-1791651809` (0700), including the original service, Sunshine configuration, four desktop entries and pre-repair display snapshot. Restore only deliberately; blindly restoring the stale entries would reintroduce the crash.

Post-repair: existing AppImage service PID 2109844 remained active with NRestarts=0; HTTP serverinfo returned status 200 and SUNSHINE_SERVER_FREE. KWin capture selected existing Virtual-HY300 at (0,0), 1280×720; H.264 Vulkan encoder was found. Readiness and encoder probing do not prove receiver playback. Cached receiver ADB address timed out; a bounded scan of the current private LAN found zero open port-5555 candidates. No fresh CLIENT CONNECTED event or identity-verified receiver foreground was available. Existing autoconnect remains running. Next step is restoring receiver power/network/ADB reachability, then allow the existing reconnect service to act and verify fresh stream evidence. No browser/window moves were made while connectivity was unverified.

## Existing receiver reconnect machinery

`outputs/projector-autoconnect.py` is the authoritative local reconnect implementation; READ it, do not execute/import a second daemon. It already runs under `hy300-autoconnect.service` using `$PROJECTOR_ROOT/work/venv/bin/python3`.

It maintains display startup/layout, advertises Sunshine discovery, finds the projector using cached `work/projector-ip` plus neighbors/private LAN discovery, verifies the exact configured Android serial, and uses bundled `work/platform-tools/adb`. The system `adb` command need not exist. It retries with backoff and restarts ONLY `com.limelight` when appropriate. It waits for Sunshine’s real HTTP readiness first.

Normal sequence: fix/confirm Sunshine → confirm projector powered on and reachable on the same routable LAN → allow existing daemon to reconnect (poll interval 15 seconds; retry backoff 120–600 seconds) → verify receiver foreground plus a fresh Sunshine CLIENT CONNECTED event and stable streaming. Historical log events alone are insufficient. Do not repeatedly force-stop Moonlight while it is connecting.

For targeted diagnosis, obtain current address from private `work/projector-ip`; do not hard-code an old IP. Use bundled ADB `devices`, connect only the known candidate, and verify `getprop ro.serialno` against the serial in the existing script before any Android input. Read `dumpsys activity activities` selectively to identify resumed component. Expected receiver is `com.limelight/.Game` while streaming. Unauthorized/offline ADB or absent network requires reporting that condition; no factory reset. Jeff may need one Android authorization tap if the existing trust is lost.

A bounded manual launch, only after host readiness and device identity verification, should REUSE the exact intent in `open_moonlight`: `com.limelight/.ShortcutTrampoline`, Sunshine’s current uniqueid, existing Desktop AppId and AppName. Read these from the existing script/server rather than guessing or inventing pairing. This replaces only the Moonlight receiver process; never force-stop Netflix or another Android app unless Jeff explicitly wants to leave it. No receiver screenshot or physical projection has been verified by this handoff.

## Existing windows and controls

Native Chrome is Flatpak `com.google.Chrome`, **Profile 1**. Oaken Path origin MUST remain `http://127.0.0.1:6090`, key `oaken-path-v1`. In-app preview has different storage. Never substitute a fresh profile or reset progress.

Existing owned titles: `Wayfarer’s Acre`, `Lootborne Widget`, `Jeff’s Wall Clock`, `Open Path Monkey`; optional `Greenhouse Loop`. Audit before opening anything to avoid duplicates. `outputs/start-wall.py` is an idempotent but MUTATING whole-wall launcher: it can open missing widgets, start Lootborne and recenter layout. Do not run it simply to reconnect Moonlight or move one video. `outputs/projector.py start` also starts services/writes local integration and prints a viewer password; avoid logging its output. Never use its `stop` action as routine repair.

For Acre-only refresh use `python3 "$PROJECTOR_ROOT/outputs/reload-acre-window.py"` to inspect its dry run, then `--apply` only if refreshing is actually requested/needed. It gracefully replaces only that owned app window using Profile 1; audit settled geometry afterward. Do not reload games to fix streaming.

Local widget server: `outputs/wall-server.py`, port6090. Existing Lootborne controls are POST `/inspect`, `/back`, `/recenter` with exact Origin `http://127.0.0.1:6090`. `/back` also recenters the underlying game in its existing gamescope display; these controls are NOT Oaken Path camera controls. Existing KWin shortcuts: `HY300 Game Inspect`, `HY300 Back Wall`, `HY300 Recenter`, `HY300 Recall Pet`. Prefer their existing visible widget buttons; mouse-only operation must remain possible. `/companion` changes pet customization/recall/preview and must preserve current fields; inspect its validation before using. Do not invent an API for arbitrary window movement.

To put a new Chrome page on the wall, reuse an existing matching window/tab when possible. Otherwise open ONLY Jeff’s requested URL in native Profile 1, identify that exact new window, then move/resize it onto the existing Virtual-HY300 using KDE/KWin facilities. Enumerate and target by verified internal window ID/caption, never by broad Chrome matching. Save original geometry for reversible changes. Keep it within (0..1280,0..720); ensure no overlap hides essential game controls unless requested. Do not grab focus from ongoing work unnecessarily. Browser media autoplay/DRM policies still apply; report what actually played.

## Photo-guided widget placement, October 11

The owner supplied a room photo showing the physical wall clock/column on the left and TV obscuring the lower-right projection. Updated only existing owned-window layout frames: wall time at (30,280), 300×150 below the physical clock; Lootborne preview at (830,20), 380×240 above the TV obstruction. Existing recenter/back behavior uses these same frames. Future Wayfarer’s Acre keeps its reserved (350,470), 460×240 frame; it was intentionally not launched because another chat owns bringing that game back. These are photo-based estimates, pending owner confirmation on the physical wall.

Clock and Lootborne preview were absent, so only those two Profile 1 app windows were opened; the existing Lootborne launcher started its original runtime. Verification found exactly one of each, the requested frame coordinates, active Lootborne service, unchanged geometry for every preexisting window, Sunshine BUSY and identity-verified Moonlight Game foreground. No game code, saves, display geometry, unrelated windows, or pairing was changed. Original layout source and a private window audit are retained under ignored work/. Receiver brightness remains at the previously requested 171/255; no further brightness change was made.

## Simple layouts: proposed next convenience step, NOT installed

Jeff wants an eventual small mouse-operated controller with only: **Reconnect**, **Watch**, **Work**, **Wall**. Do not claim those presets already exist. First restore streaming reliably using existing machinery. If Jeff subsequently asks to implement the controller, use one small local widget and existing window controls, no new server/renderer/monitor or parallel automation daemon.

- Reconnect: show actual host/receiver state; request a bounded receiver reconnect only after Sunshine readiness. No repeated loops or full-desktop restart.
- Watch: enlarge only the selected video on Virtual-HY300; optionally keep clock/pet visible. Remember prior geometry.
- Work: restore the selected video to a small corner, keeping existing game/clock widgets accessible.
- Wall: restore recorded pre-preset geometries, including Acre’s tiny size. Never globally rearrange unrelated windows.

Use explicit target selection and icons with short tooltips. Store only operational window geometry locally under ignored `work/`, never personal URLs/history or saves in Git. Missing targets should be skipped visibly, not duplicated. Start with one selected movie window; Netflix Android overlays are excluded. Do not auto-start a new controller without checking the existing login integration.

## Preservation, acceptance and return

Private baseline: `work/preservation-1791635241` (0700), logical native saves (0600), deployed outputs and display/service backups. Read `docs/RECOVERY.md`; do not restore old files just because they exist. Never copy raw LevelDB over running Chrome. Git is source backup, not environment backup.

A successful operations check means: unchanged resolution/layout; one existing native game with intact save; no duplicated owned widgets; unrelated tasks/windows preserved; stable Sunshine process/listener without climbing restart count; identity-verified Android Moonlight foreground with fresh stream connection evidence; physical output confirmed by Jeff if no supported receiver capture is available. Distinguish Deck verification from unseen projector output.

Return briefly: what was wrong, exact bounded action, current host/receiver status, whether Jeff must tap anything, what was preserved, remaining blocker. For any code/config change follow project preservation/tests/review/commit/push policy; keep machine secrets outside Git. Coordinate with the game chat before editing shared files. Game development remains owned by the game chat; projector operations owns connectivity/window placement only.

## October 11 follow-up: connected but frozen movie frame

A fresh CLIENT CONNECTED and foreground Moonlight did NOT prove a fresh picture. Android screenshots kept showing a paused movie while Deck Spectacle showed the current widgets. Both Moonlight and the existing noVNC browser receiver reproduced the stale image. Receiver-only restarts and Sunshine-only restart did not fix it. Decoder errors were observed, but software encoding did not clear the picture and the original Vulkan encoder was restored from the private checkpoint `work/stream-refresh-1791652622`. Moonlight codec preference was changed from Automatic to Prefer H.264 during diagnosis; this is reversible in its settings.

**Successful bounded recovery:** restart ONLY `hy300-display.service`, then `hy300-sunshine.service`, and reconnect the existing Moonlight Desktop intent. A newly captured receiver screenshot then showed the live clock, monkey, Lootborne and floating diorama instead of the movie. This supports a stale virtual-display capture path; decoder errors alone did not establish the root cause. No Deck/KWin/Chrome restart, game-source edit or save reset was performed. Original 1280×720 output was retained; Acre remained 460×240. Before restarting a virtual-display service, preserve current output and window geometry because monitor removal can relocate windows.

Private evidence: `work/receiver-final-restart.png` is the successful actual receiver capture; `work/receiver-verified.png` is the following capture. The incorrect old image was `work/receiver-check.png`. Do not mark future repairs complete from service activity or Deck screenshots alone: compare an actual receiver image with current content, ideally twice with changing clock/animation.
