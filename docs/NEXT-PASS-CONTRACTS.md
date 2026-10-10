# Next bounded engineering pass — contracts and one contextual recovery loop

Date: 2026-10-10. Status: proposal only; **not implemented by workspace maintenance**.
Design authority: [Game Design Bible v0.2](OAKEN-PATH-DESIGN-BIBLE.md), introduced by f60d88f and linked by ef43bd5. Runtime evidence: [Cohesion 0.1](../outputs/COHESION-0.1-RELEASE-CHECKS.md), existing tests and inspected source. Bible priorities supersede the older handoff's optional over-shoulder perspective; keep the existing layered side-on renderer. Do not treat strong direction or exploratory ideas as approved features.

## Decision and status boundaries

Decided: persistent recognizable traveler, purposeful actions, live information panels, layered side-on pixel art, shared visible equipment, low resource usage, save and projector preservation. Proposed: contextual chance events, journal contracts, several synchronized views, three traveler candidates, growing interior. Future: serious injuries, transport, disability-inclusive authored identity rigs with participatory review, homesteads, online services, marketplace and lifetime-scale content. Open architecture: authoritative simulation ownership across windows, durable bounded history, rig fitting, recovery economy and importer provenance review.

Current code is a working browser prototype, not the entire Bible. No new gameplay was added during this preparation task. The existing original woodland story retains a legacy route filename/ID for save compatibility; that does not authorize adaptation of protected films.

## A. Purposeful behavior and sustained activities

Exists/reuse: AcreCamp.choose/step/act, station paths, tool/terrain/stock eligibility, campTask phases arrive/move/work/finish, 1.3-second preparation, 12-second productive and 24-second ambient actions, once-at-completion costs/results, manual Stay, packing and explicit Pause. simulation.js owns journey stepping; ordinary menus remain live. Existing tests cover interruption/reload and resource bounds.

Smallest addition: a single contextual reason for choosing existing shelter/rest behavior, without rewriting the scheduler. Use a saved bounded interruption token so an event cannot repeatedly restart an activity. No large goal planner.

Proposed contract: ActivityIntent {id, kind, reasonCode, sourceEventId?, requestedAt, phase, elapsed, transactionId?, resumePolicy}. Eligibility returns {allowed, reasonCode}; existing task coordinates remain the movement authority. Completion occurs only in simulation. Rendering observes activity phase and elapsed; it never grants rewards. Prefer adapting existing campTask rather than persisting two conflicting task machines.

Validate: identical result with panel open/closed; reload in preparation/work/finish/packing; exactly one settlement; cancelled preparation consumes nothing; no intent thrashing; manual Stay is respected; exhausted traveler still has a recovery path.

## B. Character/gear layering and animation

Exists/reuse: actor-poses.js joint rows, 64x64 atlas cells, actor-art.js painter, renderer equipment glyphs, owned appearanceRecipe, compatible attachments, shared appearance between camp and travel. Art remains simple: shared rest/roast/pet poses, abrupt tool stow and limited turns.

Smallest addition in a later art pass: one cooking sequence with take-out/contact/stow and actual cookware; retain existing reward times. Reuse rig and atlas exporter. Do not migrate engine or add a different camera.

Proposed contract: PoseTag + local time -> body frame/anchors {head, farHand, nearHand, back, feet}; DrawEquipment {instanceId, appearanceRecipe, attachmentIds, layer, anchor}. Animation markers are visual only, not inventory transaction triggers. Stable layer order: rear equipment, far limbs, torso/clothing, near limbs/hand tool, head/helmet, foreground effects. Respect owned gear in every pose and retain fallback painter.

Validate: several helmets/weapons/attachments at walk/cook/sleep/maintenance; frame bounds and anchor continuity; small 460x240 and 360x240 views; no duplicate weapon in hand and stowed; changed art cannot change rewards. Identity/accessibility archetypes need separate designed fitting rules before expansion.

## C. Inventory, rarity, affixes, durability and progression

Exists/reuse: catalog definitions, item instances/IDs, five rarity tiers, affixes, attachments, protected three-item merge, appearance recipes, capped bag/overflow, salvage/trade, deterministic encounter-reward RNG, six perks. Level cap is currently 50; indefinite build progression is NOT implemented. Existing progression math and probability weights must be characterized before tuning.

Smallest addition now: document definition-versus-instance contracts and property tests for existing weights/effect caps. Do not add durability just to make a rain event harmful. Later add optional durability only to one tool with an automatic repair/fallback path.

Proposed contracts: ItemDefinition {id, category, slot, visual, allowedAffixes, attachmentSlots}; ItemInstance retains current id/definition/rarity/star/seed/affixes/attachments/appearance fields. Future optional condition {current,max}; missing condition means no wear, never an implicitly broken legacy item. Rarity, condition, power and provenance are separate. Transactions use stable IDs and validate sufficient materials before committing all changes once.

Validate: seed reproducibility, weighted distributions with stated tolerances, no negative costs/NaN, protected merges, capped effects, overflow boundaries, catalog changes do not recolor owned items. Preserve existing balance in the first slice.

## D. Seeded contextual chance and nonfatal recovery

Exists/reuse: JourneyEngine.random(seed,index), contextual stages/biomes and encounter IDs, recovery camp, bounded HP/energy, explicit pause and hidden-page behavior. There is no standalone contextual adversity/cooldown/recovery engine yet.

Smallest playable example: one original eligible outdoor rain delay. The traveler seeks an existing safe camp/shelter, rests under existing rules, then deliberately continues when recovered. No HP damage, tool destruction, permanent injury or new survival meter. Manual Stay and user Pause remain authoritative. Offer an off switch. Do not simulate surprise adverse events while hidden/offline in this first pass.

Proposed EventDefinition {id, eligibleContexts, eligibleInterval, probability, cooldown, severity, recoveryPolicy, maxActive}; EventInstance {id, definitionId, seed, eligibleIndex, simTime, locationId, phase, outcome}. Evaluate once per fixed eligible interval, not per render frame. Save the eligibility counter and last evaluation bucket; deterministic IDs tie to expedition/route/cursor/event occurrence. Clamp weights and choose at most one event; unrelated loot RNG must retain its current stream. An interruption checks safety and finishes or cancels the current transaction explicitly. Recovery timeout provides a safe continue option rather than a permanent wait.

Validate: off mode has zero events; ineligible biome/hidden/Pause has zero evaluations; same seed+inputs produces same event; cooldown across reload; one active event; reload at selection/recovery/completion cannot double-apply costs; manual camp cannot be silently departed; failure path still progresses. Probability is provisional tuning data with diagnostics, not a claim about final frequency.

## E. Atlas/history and save compatibility

Exists/reuse: save version 2 validation, recovery key, atomic restore regression, per-expedition completed counts/recent summaries (bounded to 32), route cursor and unfinished encounter persistence. UI log/history is not a full event Atlas or deterministic replay.

Smallest addition: bounded structured journal for the single event's start/recovery/completion, exposed through the existing information panel. No screenshots, video or replay system.

Proposed JournalEntry {id, kind, simTime, routeId, locationId, eventId, outcomeCode, itemIds?}; journal {version, nextSequence, entries}, initial cap 128 with explicit oldest-entry eviction; aggregate counts separate from retained entries. Pending settlement state must not be evicted with decorative history. Single commit boundary updates event result and journal together.

Require an explicit save-version decision before implementation: additive normalization or version 3 with a pure tested v2->v3 migration. Prefer a versioned migration if adding persistent control state. Export old state first; malformed imports must leave live state untouched. No silent version bump or overwriting native saves during tests.

Validate: old v2 fixture preserves all IDs, gear, appearance, XP, overflow and route; repeated migration is idempotent; reload halfway through recovery; bounded journal/serialized size; duplicate outcome ID rejected; future unsupported versions produce a useful error. Retained journal does not promise lifetime replay.

## F. Developer Journey DNA importer

Exists/reuse: developer journey JSON import/export, bounded schema validation, seeded ordered stages, biome/palette/encounter/pool metadata, strict catalog references and unsupported-field warnings. Existing JSON packs are runnable content, not movie ingestion.

Smallest later addition: an authoring-only Journey DNA schema plus one hand-written original outline compiled into the existing journey format. Validate locally and preview without changing the native route/save. No scraper, remote AI dependency or automatic publication.

Proposed draft {version, id, provenance:{sourceKind, rightsBasis, authorNote}, themes, palette, orderedBeats, activityAffordances, hazards, lootRefs}; compiler maps supported fields only and reports unsupported concepts. Provenance is a required author declaration, not automated legal clearance. One original storm-and-shelter outline can be the first example; proposed hazards remain inert until supported. Manual review precedes import into live play.

Validate: malformed/oversized/unrecognized data, missing provenance, executable-looking text rendered as text, unknown catalog references and deterministic compile output; preview never mutates native save. Do not download scripts or claim theme extraction is implemented.

## G. Shared simulation for expanded and compact views

Exists/reuse: one in-page authoritative simulation plus canvas/UI projections and expand/back-to-wall presentation. Native desktop monkey shares appearance with the game but runs separate activity simulation. Opening two ordinary game pages does NOT establish synchronized views.

Smallest working addition first: explicit read-only projection functions for compact/expanded presentation inside ONE owning page. Keep only one fixed-step timer and reward writer. Separate-window views are deferred until ownership is solved.

Proposed ViewSnapshot {revision, simTime, activity, appearance, equippedItemViews, location, vitals}; Command {id, expectedRevision?, kind, payload}. Commands go through the single owner and validate current state; snapshots contain no account secrets. Browser localStorage is persistence, not a locking protocol. BroadcastChannel alone cannot guarantee one owner across crashes or races; a later architecture decision must establish lease/election and split-brain tests or a local owner service.

Validate: two in-page views show same time/equipment/outcomes; closing one view doesn't stop simulation; no view grants XP; rendering throttle doesn't affect simulation; simultaneous command/reload tests before any multi-window claim.

## Recommended implementation order and release gate

1. Reconcile/checkpoint; freeze current economy and native deployment. Add fixture-level contract tests for existing items, activities and save state. Establish event IDs and explicit migration plan before code edits.
2. Implement only the single seeded outdoor rain-delay event, existing shelter/rest response and safe continuation. Persist minimal recovery state and journal transaction in the same bounded change. Reuse existing camp animations.
3. Expose one event card and current intent in existing live UI; add pure compact/expanded projections in the same page only if needed for that card. Show travel -> rain -> shelter -> existing recovery -> deliberate pack -> continue. Reward remains existing encounter/camp reward, not an extra unbalanced grant.
4. Verify deterministic event/off switch/cooldown, old-save migration, interruption/reload, menus, resizing and one measured foreground run. Compare no-event baseline performance and memory. Use disposable origins/profiles; preserve native save and projector before deliberate deployment. Document actual wall-clock observation separately from accelerated simulation; review diff, commit, push and verify SHA.
5. Stop and return results. Then authorize the cooking/sleeping/maintenance art pass. Limited inventory/condition follows when first loop is readable; Journey DNA compiler and separate shared-owner windows are later bounded passes.

The first pass is successful when one complete new low-stakes event loop is understandable, reproducible, nonfatal and recoverable. It is not permission to build seven partial subsystems, new worlds, huge catalogs, online services or procedural character selection. Architecture notes alone are not shipped features.
