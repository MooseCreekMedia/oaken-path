# Workspace restoration and next-pass preparation — 2026-10-10

## Completed maintenance

Canonical repository remains the original Deck project; private remote remains MooseCreekMedia/oaken-path. Clean local main was fast-forwarded from 4fc688a to verified remote ef43bd547a476e454b701d6574e4281f636b1fe5. Only README and the Design Bible changed in that upstream update. This maintenance adds reviewed documentation only; no game/renderer/save/service configuration changed.

Read Design Bible v0.2, recovery/workflow, current implementation evidence and relevant code. docs/NEXT-PASS-CONTRACTS.md records existing/reusable/missing contracts across activity, sprite/equipment, item math, seeded chance, journal/save, Journey DNA and shared views. AGENTS/README point to it. A separate local Design Studio pointer was added without replacing historical handoff files or inventing cloud synchronization. No message was sent to the design conversation.

## Updates

Inspected Discover's known pending Flatpak entries and verified package-manager state. Edge was not running and was updated via its actual system Flatpak backend from 154.0.4258.62-1 to 155.0.4283.45-1. Initial user-installation command correctly reported not installed and changed nothing; the system-scoped update succeeded. Installed version was checked afterward; Edge no longer appears pending.

ChatGPT is the existing user Flatpak io.github.rulin132.ChatGPT, configured chatgpt origin/master. Installed 26.1002.52244; offered 26.1007.21434. Deferred because this active Codex turn and other open sessions are hosted there. No safe continuity/restart proof was established. Pending GNOME Platform, Wine Gecko and Wine Mono are supporting runtimes, not requested ordinary application changes; deferred rather than changing shared components while active work runs. No OS/kernel/firmware/driver update, reboot, logout or session termination.

## Desktop and reusable launcher

Verified work conversation's actual title is Oaken Path Game WIP, rather than the descriptive Game Working Progress name. Exact design conversation is Design Studio Setup. Existing verified windows/session IDs were reused; no duplicate chat/task created. Selected windows are accessible on the left monitor and Deck screen respectively. Native Acre geometry and virtual projector display remain unchanged.

Private launcher: ~/.local/bin/oaken-workspace (Bash, mode 0700). Private helper/config under ~/.local/share/oaken-workspace (directory 0700; target configuration 0600). Desktop app entry Oaken Workspace is installed locally. Session IDs stay outside Git. Uses verified Flatpak launch executable and KDE/KWin Wayland scripting, not X11-only activation, browser database editing or authentication manipulation. A lock prevents simultaneous launcher invocations; scripts have unique names, bounded response waits and are unloaded after execution. No auto-start service or boot configuration added.

Tested bash syntax, Python syntax and one live normal invocation: both existing windows were reused/focused. Exact window IDs are valid only for this desktop session. If IDs become stale but app windows exist, launcher does not guess which is which or open extra windows. If the app is absent, it launches the same installed app once and waits for a window. It then prints the required manual step: select the existing two conversations from history in separate windows. Exact automatic reopening after restart is NOT verified or claimed. No fabricated protocol/URL was used. Cold-start branch was not executed because that would require disrupting the active app. This is a deliberately partial launcher, not a fully automatic two-conversation restorer.

## Preservation and verification

Original native Profile 1 save comparison still preserves level 21, bag 150, overflow 30, equipment, XP and route choice/cursor. Autonomous clock/food may advance normally. Five hy300 services active with zero restarts. Current native game remains at x350/y470, 460x240; Virtual-HY300 1280x720/60 retained. No gameplay reload or deployment replacement needed for documentation changes. Local HTTP availability and visual desktop state were checked; physical receiver/audio/power-cycle not claimed.

Private environment checkpoint work/preservation-1791612719 includes deployed game, Chrome Profile 1, ChatGPT/Codex profile, logical native game save, service/configuration copies and a newly added private launcher checkpoint. All payload hashes validated. Live profile copies remain best-effort snapshots, not atomic exports or off-device backups. Source recovery tags visual-pass-baseline and cohesion-0.1 remain unchanged. Consult docs/RECOVERY.md; nothing was restored over live state.

No other active implementation task was listed; current maintenance turn is active. No git/rsync task was found. Existing interface warnings and ephemeral Design Studio cwd problem are documented in the previous local preservation report; they are not grounds to discard queues. This pass did not restart the app or claim all pending indicators resolved.

Documentation links/diff and Bash/Python syntax checked. Five runtime suites passed in the immediately preceding maintenance pass against hash-matching unchanged runtime; this pass adds no runtime code and does not claim a new browser soak. Before commit, ensure only intended documentation is staged; local launcher state, environment, saves and desktop captures remain ignored.

## Proposed next pass, not begun

The Bible now calls for a contracts/vertical-slice pass before further art. Start with one seeded low-stakes outdoor rain delay, eligibility/cooldown and off switch, existing shelter/recovery/packing, bounded event journal and explicit backwards-compatible save decision. Keep loot math and rendering engine frozen. Finish the full travel -> chance -> response -> existing reward -> camp -> continue example with fixture reload/atomicity tests and measured UI review. Follow with the earlier suggested cooking/sleeping/maintenance art pass after the loop is coherent. Do not implement seven systems at once.

Remaining limits: ChatGPT/runtime updates deferred; exact conversation cold reopening unsupported; pending-interface cause not conclusively resolved; physical hardware checks unverified. Current prototype remains operational.
