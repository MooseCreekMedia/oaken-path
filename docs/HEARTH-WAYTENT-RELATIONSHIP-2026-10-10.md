# Oaken Path — Hearth & Waytent Relationship
Date: 2026-10-10
Status: Design Studio exploration (no gameplay implementation authorized by this document)
Linked sources: docs/OAKEN-PATH-DESIGN-BIBLE.md and docs/LIFE-CHAPTERS-HOMESTEAD-ACTIONS-CAMERA-2026-10-10.md

## Decision
User chose **C: a permanent homestead and a magical expandable travel shelter that are connected**. This is a creative-direction decision. Naming, magic rules, instant-travel options, inventory transfer and future building mechanics below remain proposals until separately approved.

## Proposed metaphor
**The Hearth** (working name): permanent physical place, with the same stable location in the larger world. A-frame/treehouse or other organically evolved architecture chosen partly by traveler personality and partly by player guidance. Holds all long-term souvenirs, display objects, workshop, garden, utilities, guest and monkey spaces, personal history. It's a physical autobiography, not an unlimited building sandbox.
**The Waytent** (working name): increasingly unusual traveling shelter, initially a plain bedroll/tent, later bigger inside than outside. A recognizable extension of home but a separate camp and inventory budget. Can contain selected cherished decor, stove/fire, bed, limited workstation, maybe a small connected magical doorway when unlocked through story and world rules.
**The connection**: shared architectural/material motifs, tracked owner, item provenance, memory album, recipes and meaningful upgrades. Not automatically unlimited teleportation, storage or instant delivery from the homestead. The connection can acquire a tangible in-world 'Rootline', door, branch, fold, memory mirror, hearthstone or bonded trunk, but story and simulation should define access conditions.

## Physical geography and camera
The Hearth exists at an actual, returnable location on the Path. It is not a second traveler simulated alongside the traveling one. While traveler is away, home may show simple passive ambience/growth under explicitly modeled rules. Do not duplicate traveler or rewards.
At camp: the little traveling diorama visibly transforms from movement into setup. Tent appears, character assembles, prepares food, maintains gear, rests. Zooming toward tent can transition via roof folding away, cutaway or separate interior projection of exactly the same activity state. Small windows retain a close readable shot; larger window reveals detailed house-like interior.
When at Hearth, a familiar home-base composition replaces temporary camp. Its evolving structure and display objects can be browsed via compact snapshot or detailed cutaway. Interior expansion is staged with supported art/actions and persistent room IDs, not arbitrary generated rooms that cannot render.
The Waytent can visually echo the Hearth's roofline, materials, window shape, textiles and family objects, preserving recognition.

## Three candidate forms of connection
1. **Sentimental connection only**: Waytent decorations resemble home; global journals/progression shared, but all resources require physical travel. Very coherent survival; risks making tent magic mostly cosmetic.
2. **Pocket annex**: a private small room with a stable interior carried between worlds, but no unlimited access to home storage. Player can choose what goes in; gear can be stowed in portable storage. Strong default.
3. **Conditional Hearth Door**: after encountering certain worlds/upgrade, a doorway can sometimes link camp to the fixed Hearth—only when safe, perhaps only near permitted waypoints, with limits/cooldowns/costs. Adds wonder, rare return visits and meaningful logistical unlocks. If permanently unrestricted, trivializes route logistics, injury recovery and carried-object choices.

**Provisional recommended hybrid**: Pocket annex initially; later optional conditional Hearth Door. Do not assume all worlds allow door activation. The Waytent remains a travel tool, not a universal escape hatch. Player does not need to click an interface every time the tent is set up.

## Inventory and equipment truth
- Traveler's equipped items, worn gear and carry pack are one authoritative inventory/build. Rarity and protected favorites remain safe.
- Waytent holds a **bounded field stash** selected/packed before departure or acquired en route. Supplies, cooking kit, folding tools and display trinkets occupy understandable categories.
- Hearth holds a separate **long-term home stash, display inventory and installed objects**. Showing a sword as a mounted trophy needs unambiguous ownership semantics; it cannot simultaneously be traded/equipped unless deliberately replicated as a non-owning memory projection.
- Magical connection can reflect memories/recipes and small chosen furnishings; do not duplicate objects or let online valuable artifacts spawn through changing views.
- Returning from a journey triggers meaningful sorting/display/upgrades. The traveler may autonomously suggest placement under policies while final disposal/trade/rare-item decisions remain protected.
- Critical crafting requires material and tool presence in the correct physical location; exceptions need explicit story/gameplay rule, not UI convenience that silently moves items.

## A lived story example
First week: traveler uses a bedroll and small kit; finds a stick, whittles a whistle, survives a few encounters, starts collecting odd objects. First shelter may be the only 'home'.
Later: establishes a permanent grove site and makes first small A-frame. Tent grows canvas awning and a small personal interior. Their favorite lamp appears in the tent while it is carried and later returns home.
Months: regional journeys introduce carpentry, better tools, cloth, an old sword, potted herbs; they add workbench, raised deck, shelves and kitchen. The Waytent may develop a compact folding stove or craft table; it remains small outside.
Years: a technological world yields solar panel, television, microwave and VR equipment; these require power and valid installed space at home, not magical categoryless props. A dangerous remote journey brings back a rare artifact; its display at home records the date, place, and story. The Waytent's appearance evolves but does not visually contain the entire estate.
Homecoming: camera visits stable property and the traveler unpacks, greets companions, changes displays, eats a meal and perhaps spends a while enjoying home. Then they choose or drift toward another journey. Journaling remembers returns, upgrades, dramatic events and mundane rituals.

## Design boundaries
- Avoid requiring frequent home maintenance or forced trips home to continue an epic journey.
- Avoid infinite-storage/extraction shortcuts that invalidate rarity and meaningful travel planning.
- Avoid all-purpose magic without world rules: an early basic tent shouldn't instantly become a spaceship, market vault and teleport system.
- Avoid homebuilding requiring the player to place every chair or nail; player influences theme/upgrade priority, traveler handles mundane details.
- Avoid mandatory multiple rendering/simulation engines and full physics for tent interiors; a cutaway or camera-projected room is enough.
- Keep default autobattle/loot/rest/build heartbeat alive while home acts as slow-burn reward.
- Mobility accessibility must include physical ramp/door/interior affordances, actual reachable rooms/activities and alternative traversal; a wheelchair-using character should be at home everywhere.
- Magic-technology compatibility requires recipes/energy/data and world-specific rules; cross-world items retain provenance and meaningful identity.

## Data/technical sketch, not mandate
homeSite {id, worldId, location, propertySlots, builtModules, installedUtilities, petsResidents, displaySlots, visitors, lastUpdated}
waytent {id, expansionTier, kitStash, selectedDecor, moduleSockets, interiorScene, currentCampLocation, setupState, doorwayRules}
itemInstance {id, owner, locationKind: pack|fieldStash|homeStore|homeDisplay|installed|transit, installedSlot?, provenance, protected, decorationProjection?}
world/route {stable location IDs, permitted campsite conditions, conditions/costs for optional magic doorway, environmental interaction affordances}
view projections (travel scene, camp, interior cutaway, hearth close-up) always read *one* authoritative traveler/activity and equipment state. Different visual scenes may animate independently but must not independently grant XP/loot/resources.
Save/migration and rollback must be designed before introducing any new item locations; do not change the existing schema on a design-only prompt.

## One pending interrogation choice
What does **connected** actually mean to Jeff? Choose:
A. The tent's space feels like an extension of home but no literal doorway (symbolic/material link).
B. The tent has a persistent pocket interior but no instant route home (practical link).
C. At some point, the tent can open an occasional real door to the home (conditional magical link).
The recommended direction is B initially with C as an earned possibility, but the user should choose the feeling—not be forced into a tech-spec discussion.



## Second interrogation — What if the home travels? (October 10)
Jeff further clarified the Howl-like magical door, a possible **walking/moving home** in which the interior may be the same home, not merely a second pocket-room. Above all, the traveler must continue actively walking and adventuring in a changing outside world. They should never be forced to abandon the journey merely to maintain a home. The eventual creature-like traveling dwelling is an **exploratory possibility**, not yet DECIDED. The previous Option C (permanent home + magical travel shelter connected) still stands, but the meaning of "permanent" may evolve from "fixed to one latitude" to "one stable continuous home with a movable outer body and anchor points." This needs direct owner clarification.

### One address, several shapes — synthesis to test, not decision
Core proposed abstraction: **ONE continuous Hearth interior and inventory identity, with multiple exterior configurations and location rules.** It may be manifested via:
- **Folded kit (early):** traveler carries bedroll and a backpack; always has basic portable camp; not a hidden palace at game start.
- **Unfolded shelter (early/middle):** persistent tent grown into A-frame field cabin with limited visible rooms and stations; pack→unfold→relax→refold are sustained authored actions. Scenes share stable interior IDs so possessions do not appear from nowhere.
- **Anchored house (middle):** choose and build on a real site, then expand architecture, greenhouse, decks, utilities and trophy spaces. A true place can be revisited. Personal home must not become mandatory chore management.
- **Walking dwelling (late/earned possibility):** enough original journey discoveries allow architectural chassis/creature-mount/legs to move home itself at some times. The traveler normally walks **beside or ahead**, chooses to ride occasionally, while a larger moving home slowly follows on traversable terrain. It cannot squeeze into every cave, ship deck, stair, underpass or universe without rules.
- **Magical doorway**: a consistent actual interior accessed from configured outside entry points. A limited door destination dial can produce thrilling narrative possibilities, but must be a real link with state, geography and access restrictions, not an empty teleport animation. Howl is an inspirational feel reference only; create original iconography and lore.

This supports a fixed homestead location for most of the character's life while optionally letting its shell migrate later. Alternate candidate: the home stays planted, tent opens to the same interior through a portal; no physical moving architecture. Both must be compared before deciding.

### Visual story experiments
**A: first 20 hours** — Tiny walker passes through woods, auto-battles, finds a whistle, cooks outdoors; unpacking bedroll is visible. No complex home, magic hidden or nascent.
**B: 200 active hours** — Traveler returns with a strange old metal hinge/seed, crafts a compact A-frame tent and anchors a home grove with first meaningful storage and gardening. Tent doorway begins leading to a familiar persistent kitchen, but larger work areas require real upgrade/conditions. The camera can switch from exterior miniature to roof-peeled interior without pause.
**C: far later** — Traveler chooses a snowy multi-week expedition. Their evolved house follows slowly on articulated roots; traveler walks in front while monkey peeks from window. House rests at a valley lip; traveler takes a narrow path into a ruin, fights, comes back with rare artifact. The walking house has real weight, passage affordances, setup/rest decisions and a stable interior; it never awards loot independently.
These hours are illustrative STORY scales, not decisions, unlock thresholds or fairness guarantees.

### Autonomy and extended idle runtime
We must serve a person who leaves Oaken Path running continuously for a year AND a person who watches two hours a day. More runtime should naturally lead to more progress; do NOT hard-cap engagement or silently penalize idle players. But do not promise infinite fully authored stories or let automated bots capture unlimited server-issued finite collectibles.
Use story episodes whose *qualities* and long-term histories vary through rules, authored world packs and genuine player-life interaction. Depth comes from return visits, different roles, compounded item effects, relationships, home state and scene-specific affordances, not endless random shuffling.
**Pacing bands** (to test): several-minute task/encounter scenes; sustained camp windows; multi-hour chapters with narrative checkpoints; longer story arcs of variable length and peaceful interludes. Real/calendar holidays are optional presentation milestones, not combat or survival timers. Pause/offline rules must be explicit; do not silently advance dangerous combat while app closed.
For 24/7 use: avoid assuming every minute must drop top loot; ordinary activity, modest gains and occasional rare events; low distraction. Important unique story beats and catastrophic outcomes should be replayable/viewable from history, with optional safe deferral of irreversible outcomes while nobody is present. Global numbered/scarce items need authoritative server issuance, fraud controls, issuance policy and fairness review; don't claim offline RNG achieves network-limited scarcity.

### The walking-home technical trap
A home with legs should NOT become another fully simulated NPC that fights, travels, crafts and awards loot in parallel. Treat it as a **vehicle/location state** controlled by the same authoritative simulation and activity scheduler: packed | deployed | anchored | walking | parked | traveling-with-party. Define valid terrain and path clearance. Its animation can be procedural at 2.5D miniature scale while preserving authored entrances, interior consistency, and readable equipped traveler. Any companion/house ambient motion without separate rewards is fine.
If the house follows continuously and never limits movement, the backpack and campsite cease to matter. Protect contrast: narrow dungeons, boats, stairs, cities, storms and world rules can require parking/stowing; preparation should create choices, not onerous micromanagement.
House mobility should be an exciting evolving visual consequence of actual discoveries rather than a rigid mandatory level unlock.

### One design question, not yet answered
If Jeff can have only ONE defining fantasy, is it: **(A) the small traveler walking with a marvelous growing dwelling occasionally behind them, which can follow on a journey; or (B) a continuously magical tent/door that opens into the SAME homestead wherever the traveler makes camp, even though the outside building is anchored elsewhere?** Hybridization possible, but choose the emotional center first before specifying both at maximum fidelity.
