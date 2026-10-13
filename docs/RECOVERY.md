# Save, source and deployment recovery

GitHub preserves curated source. It does **not** preserve runtime progress, machine configuration, installed dependencies or the projector installation. Never copy credentials or browser data into the repository.

## Existing Deck installation

Canonical project: `/home/deck/Documents/Codex/2026-10-09/so-we-ve-got-this-hy300`. Deployed source is `outputs/`; machine state, dependencies and private backups remain under ignored `work/`. The running path is Deck virtual monitor → Sunshine → Moonlight. No repository command should reset or reconfigure those services.

The native app uses Chrome **Profile 1**, origin `http://127.0.0.1:6090`, localStorage key `oaken-path-v1` (current save version 2). The application also maintains its recovery key `oaken-path-v1-pre-polish`. On this Deck, native storage files are under `~/.var/app/com.google.Chrome/config/google-chrome/Profile 1/Local Storage/leveldb`. The in-app preview has a separate profile; do not mistake its progress for the native save.

Prefer the game's Export/Restore controls for a logical backup. Verify the exported save before replacing anything. Never reset the live save for a test. Tests use memory-only fixtures or a different origin/profile. Existing pre-pass private backups remain in `work/`.

The Git-preservation pass additionally created `work/preservation-<timestamp>/`: hashed deployed outputs, Profile 1 Local Storage, available Sunshine settings, service fragments and KWin settings, protected by a mode-0700 parent. The local-only `outputs/GIT-PRESERVATION-STATUS.json` identifies the exact directory and limitations. Services were copied/read, never restarted. A live LevelDB file copy is best effort, not an atomic export. The same private checkpoint also contains `oaken-path-v1.json`, extracted read-only from a complete native game-key record and validated against the current save schema (version 2, level 21, 150 items, 30 overflow). It can be reviewed/imported with the game’s Restore control if recovery is deliberately needed. This local backup is not off-device disaster recovery. Keep the original `work/` dependency/runtime files; Git does not recreate them.

Do not restore raw browser database files into a running Chrome profile. Prefer a validated JSON restore through the game; any low-level database recovery requires a separate deliberate procedure with Chrome stopped safely and the current profile backed up first. Do not broadly restore service/configuration files when only game source needs rollback.

## Source checkpoints

- `visual-pass-baseline`: reconstructed immediately preceding runtime, using the verified six-file pre-cohesion backup and unchanged remaining runtime/assets. It was committed now; this is not historical Git evidence.
- `cohesion-0.1`: tested completed cohesion runtime plus documentation/tests.

Inspect a checkpoint without touching deployed files:

```sh
git worktree add --detach work/inspect-previous visual-pass-baseline
```

To restore the previous game implementation, first back up current source and save. Compare that worktree, then replace **only** these six deployed files from its `outputs/`: `camp-system.js`, `game-state.js`, `simulation.js`, `game-ui.js`, `oaken-path.html`, `visual-camp.js`. Do not copy private runtime state or change services. Use the existing scoped `outputs/reload-acre-window.py` helper to refresh only Acre after reviewing the replacement; do not restart all of Chrome or Moonlight. Verify Profile 1 progress, settled 460×240 geometry and the projector receiver. Commit the rollback as a new change after its applicable tests, rather than rewriting history.

For a byte-for-byte deployment checkpoint, inspect the private `preservation-*` archive's manifest and `deployed-outputs/` instead. Baseline source tests may differ from the new cohesion-transition tests; choose assertions appropriate to the version being restored. No rollback was executed during the preservation pass.

## P0.9 checkpoint — 11 October 2026

`art-p09-baseline-20261011` preserves source at `5b0b3f5`. Private `work/p09-preservation/` contains the pre-pass deployed outputs and 230-file validated manifest, logical native-before/pre-refresh/after JSON (0600), best-effort Profile 1 storage and settings/session copies, and Sunshine/KWin/unit copies under 0700. These are local-only, not GitHub disaster recovery. Do not replace live browser state during ordinary source rollback. See ART-P09-RELEASE-2026-10-11.md for the source-only comparison/rollback procedure.

## P0.9.1 checkpoint — 11 October 2026

`art-p091-baseline-20261011` preserves pre-pass source at `81659d1`. Private `work/p091-preservation/` holds the pre-pass deployed outputs, checksummed manifest, validated logical Profile 1 save and best-effort browser storage/settings, plus Sunshine/KWin/service snapshots under mode 0700. `work/p091-intake/` holds restricted authoring inputs and the editable adapted Blender project; it is not a public CC0 asset bucket. Source Git does not back up these directories.

For source-only recovery, create a detached inspection worktree at that tag, compare the P0.9.1 release's changed paths, then deliberately revert only this pass's game source/assets as a new commit. Do not restore browser databases, change origin/profile, import old saves or replace projector configuration. Use the existing scoped one-window refresh helper only after confirming exactly one Acre window, then verify live progress and geometry. No rollback was performed by this pass.

## P1.0 checkpoint — 11 October2026

`world-p10-baseline-20261011` at`e62cede` preserves the prior runtime. Private`work/p10-preservation/` contains checksummed deployed source, logical native save, best-effort Profile1 storage/settings/sessions and Sunshine/KWin/unit configuration under0700. P1.0 keeps save version2 and adds optional version1`worldClock`/`environmentMemoryV1` fields; no inventory reset. Older source ignores these fields. For source-only recovery, inspect the tag and revert only the reviewed P1.0 source changes as a new commit, preserving current progress and profiles. Do not replace raw databases or import an old save to change visuals. Use the scoped one-window helper and verify settled460×240 geometry, native progress and receiver. See WORLD-P10-RELEASE-2026-10-11.md.

## P1.1 checkpoint — 12 October2026
Baseline tag demo-p11-baseline-20261012 =7649821. Private work/p11-preservation contains253 hashed baseline files, logical native save and best-effort Profile1/environment copies under0700/0600. Source-only rollback must account for the new valid read camp task: older source needs that one action normalized to rest, not an old inventory/save restore. See DEMO-P11-RELEASE-2026-10-12.md. Never replace live profile files or projector configuration.

## P1.2 checkpoint —12 October2026
Source tag art-p12-baseline-20261012 =6888af0. Private work/p12-preservation contains254 initial hashed source/profile/config/logical files under0700/0600. Revert only reviewed art/UI source as a new commit; preserve live storage/Profile1/valid read task and services. See ART-P12-RELEASE-2026-10-12.md. No rollback performed.

## P1.3 visual correction preservation

Review work stays on `codex/reference-p13`; live P1.2 deployment/Profile1 were not replaced. Source recovery tag `reference-p13-correction-baseline-20261012` records first P1.3 at b5c047b. A separate restricted `work/p13-correction-preservation` contains deployed files, validated logical native save, best-effort hot Profile1 storage/session copies and integration settings. The logical save is the primary verified recovery payload; a hot LevelDB copy is not guaranteed transaction-consistent. Do not import any test fixture into live storage. Use a separate detached worktree to inspect a baseline; no live restoration is needed because the working deployment was never changed.

## P1.4 undeployed review checkpoint
`reference-p14-baseline-20261012` =4414064 preserves P1.3 correction plus current main documentation before P1.4. Separate private `work/p14-preservation/` retains validated logical native save, best-effort hot Profile1 files, deployed source and integration configuration under0700/0600. Native P1.2 was never replaced; no live restore is needed. Review `docs/REFERENCE-P14-REVIEW-2026-10-12.md` and inspect the baseline in a detached worktree before any source-only revert. Never import a fixture or replace live browser storage for an art rollback.

## P1.5 source-only review checkpoint
`image-locked-p15-baseline-20261012` =99bdf90 reconciles P1.4/main/Astra before this pass. Native P1.2/Profile1/6090 were not replaced. Private `work/p15-preservation` retains validated logical save, best-effort hot profile copies, deployed outputs and integration settings with checksums and restrictive permissions. No live restore needed. Inspect the baseline in a separate detached worktree; revert reviewed source changes as a new commit only. Do not import fixtures or restore raw browser databases for an art rollback. See IMAGE-LOCKED-P15-REVIEW-2026-10-12.md, including observed window geometry changes and unavailable receiver evidence.

## Companion miniature checkpoint — 13 October 2026

`companion-miniature-baseline-20261013` = `9cb9b45`. Native6090/Profile1 was not deployed or reset. Private `work/companion-miniature-preservation` holds hashed deployed source, validated logical native and preview save backups, best-effort hot profile copies and integration settings (0700/0600). Review the companion release for exact checks. Revert only presentation/helper source as a new commit; never import old saves for a visual rollback. The optional helper is `oaken-companion-desktop.service`, port6107, private geometry at `~/.local/state/oaken-companion`. Its stop does not stop the game; the existing preview shortcut starts it again and restores the existing single window. Ordinary native/projector services need no restart. Classic 6099 presentation is obtained by removing the companion query in the same page, never opening a second writer.

## TCL review checkpoint

`tcl-tv-baseline-20261013` =37d2927. Private `work/tcl-tv-preservation/` contains current native/preview storage and companion/config source checkpoints. Use **Oaken Path — Return to Mini** to recover window visibility on physical eDP-1, including when TCL is unplugged. `tv-mode.json` under the private companion state directory separates TV placement from the mini. Revert reviewed source only as a new commit if needed; do not import old saves, rewrite profiles or change streaming/display settings. See TCL-TV-REVIEW-2026-10-13.md.

## Living-world art checkpoint — 14 October2026

`art-quality-baseline-20261013` =290dfce; private `work/art-quality-preservation/` holds original source/Blender, native deployment/profile and settings, native logical exports and preview snapshots. Native6090 was never redeployed. The new kitchen node moved from z=-1.05 to-.3; forward loading accepts/corrects the exact old coordinate inside the original owner. **Full rollback must first pause/save the current6099 owner and normalize only that exact kitchen path/position back**, not import old inventory or raw databases. Follow LIVING-WORLD-ART-RELEASE-2026-10-14.md, restore the prior pause flag after cache-refresh, and verify protected state. Source checkpoint alone is not a runtime backup.
