# Oaken Path — Astra master design
12 October 2026 • DESIGN PROPOSAL • no implementation or deployment authorization

This is a design expansion of the canonical Design Bible, not a replacement implementation status. Read this index with ART-BIBLE.md, COMBAT-AND-ECONOMY.md, WORLDS-AND-LIFE.md, CATALOG.md, SHOWROOM.html and SOL-HANDOFF.md in this directory. The latter is the single future implementation prompt. All new mechanics, numbers, item records and drawings are **SPEC ONLY** unless explicitly attributed to existing release evidence. Owner approval remains separate from technical verification.

## A. Creative constitution

**A little place that remembers you.** A traveler leaves a warm, improbable greenhouse island to bring back useful, beautiful things. The player's decisions shape what the traveler carries, how they overcome trouble, and what home becomes. The reward is both a stronger build and a more personal place to look at.

The game has three interlocking pleasures: watch an intentional life, arrange a consequential build, and discover a world that changes what is possible at home. Expedition → encounter → useful find → return → make/use/display → new intention is the governing loop. Battles and domestic actions use the same owned objects and consistent body. No disconnected showroom hero, fake equipped costume or reward for an animation that never legally completed.

The approved image is the home's compositional authority: warm greenhouse over an asymmetrical rooted cliff; lantern tree left, hearth and traveler foreground-left, reflective pond foreground-right, windmill and feeder fall right, cyan machinery underneath. It is not a texture to paste behind the actor. The rear and interior are original extrapolations of this exact place, not claimed visible in the reference.

The emotional register is dark-cozy craftsmanship: repaired copper, mossy stone, glass protecting tender plants, small comforts in strange weather. Cyberpunk is another craft language—ceramic circuit channels, wet ink-black alleys, fabric insulation—not a universal rainbow emission pass. Wonder needs quiet intervals.

The player tends rather than babysits. Ignoring the game cannot destroy protected possessions, strand a menu, or cause starvation death. Optional choices can improve yield, specialize a build, change a route or begin a project. They must not be required every five minutes. Actions are readable before tooltips explain them; detailed numbers and history remain available.

One authoritative simulation, one saved traveler, one inventory. The battler/world, circular home companion and desktop pet are **views of the same state**, not three competing engines. A new view cannot mint items or advance time independently. The desktop creature can be playful without clicking, moving, reading or closing the user's windows.

Breadth comes from authored families and constrained combinations. Quality comes from a few exceptional physical exemplars. Two thousand concepts are a design vocabulary, not a promise of two thousand hand-made models, balanced runtime entries or earned possessions. A commercially releasable world needs its own identity or documented adaptation rights; calling a copy a spoof is not a rights strategy.

## B. Reconciled baseline

| Fact | Evidence / qualification |
|---|---|
| Design main | Fetched `1318abea9bc21a215ce3e222a6a7ca8e26d48b47`; canonical main checkout itself remains `52ca263`. No pull into deployed checkout. |
| Review source | `codex/reference-p14`, `7ef5cbf29f6a759d3895303557adc0be4d8962c8`; clean on inspection. Main is 6 commits ahead / 5 behind this branch. Never silently merge. |
| Actual installation | P1.2, not P1.4. P1.4 report records native level23, bag150, overflow30, Profile1, imported Oz/Tidekeeper, one 460×240 window. These are last-release observations, not a new live-save verification by Astra. |
| Foundation | Existing 10Hz writer, 88 definitions, compiler/imported journeys, camp and inventory, clock, ground memory, Three.js, Blender environment and rigged avatar. Preserve IDs and behavior. |
| P1.4 technical evidence | Report: 16 Node + 10 browser suites, 60.707s capture, p95 frame33.8ms, CPU7.3ms, 133 draws/155,594 triangles. No tests rerun by this design pass. |
| P1.4 art | 68 exported batches, stronger greenery/roof/shore/lights. Exact match still not met. Astra inspected the actual comparison and exact PNG, not just the report. |
| Fixture versus native | Recorded fishing rewards belong to a disposable native-copy fixture; not proof of new native fish or a changed home water flag. |
| Desktop | Report confirms existing projector services/receiver; transparency BLOCKED, Chrome opaque. Separate monkey animation not independently certified. |
| Reference | Exact original verified SHA256 `59afae70e2e20c410567923cfe2924e520a8f36bc5c365063020aa060986f655`. Source retained privately, not added to Git. |

Older Bible/roadmap paragraphs say various passes are “next,” or P1.4 is running. Current AGENTS and reconciliation supersede those historical labels. This design branch does not rewrite those historical records or imply deployment approval.

## C–G. Deliverable map

- **ART-BIBLE.md:** measured composition, Blender construction, materials, lighting, animation, sockets, 360° treatment, LOD, UI and ten visual falsification checks.
- **COMBAT-AND-ECONOMY.md:** bounded tick math, defense order, statuses, AI, loot, merges, attachment rules, numerical cases and balance limits. `catalog/math-checks.json` contains executed design arithmetic, not engine regression results.
- **CATALOG.md + catalog/*.json / *.csv:** 1,024 weapon concepts and 1,024 other concepts; 32 premium briefs and eight complete build recipes. Catalog uniqueness is grammar-level and ID-level, not a claim that every generated combination is fun or modeled.
- **WORLDS-AND-LIFE.md:** three authored connected packs, five expansion packs, needs/action contracts, construction, memory, seasonal rules, pets, visitors, ships and journey import.
- **SHOWROOM.html:** local, read-only visual design document. Browse all concept records, palettes, reference landmarks and system statuses. Its diagrams are design schematics, never Blender renders or gameplay evidence. It neither loads nor writes game storage.

## H. Dependent delivery roadmap

1. **Art gate first.** Reshape greenhouse, tree and rooted undercroft into one accepted native-size composition; keep existing game running. Lighting/material refinement follows the large forms, then vegetation. Do not bury rejected silhouettes beneath thousands of details.
2. **One shared body contract.** Resolve eight-angle popping/contact through the hybrid rendering proposal; one sword, bracer, greave, bracelet and pack tell the same ownership story in three views. One seated cooking action must work through approach and cleanup.
3. **One integrated encounter/build/home change.** Use a small opt-in disposable demonstration: two distinct builds, legal loot, one explicit three-item merge and one material-paid stepping-stone segment. Keep legacy combat and saved equipment compatible until reviewed.
4. **One second-world route preview.** Present the Neon Rain District as PREVIEW with art palette/map and a route endpoint. It is not a finished second expedition and cannot award its proposed loot yet.
5. **Broaden only after acceptance.** More families, forest journey, fulfilled needs, construction and seasons. Each addition needs a readable activity, legal outcome and reliable restore. Transparency is a separately bounded platform gate. Multiplayer/marketplaces are late opt-in products, not item-rarity infrastructure today.

The next pass is intentionally not the entire roadmap. Future Sol must reconcile main and the P1.4 branch explicitly, preserve both histories, and select a safe source baseline without touching native deployment. Review branches are not automatic release candidates.

## J. Challenge note and decisions

**DECIDED owner requirements:** exact home reference; persistent owned appearance; three scales; autonomous useful behavior; true desktop transparency as eventual product requirement; one writer; protected native state.

**PROPOSED by Astra:** Wayline charters connecting a fixed remembered home to expedition regions; hybrid skinned rendering; seven rarity bands; a 6×5 tactical pack overlay; three defense archetypes; the world/item/life rules here. These are design decisions for review, not previously approved canon.

**EXPERIMENTAL:** material style under real native sampling, close skinned/pixel blending, low-cost reflected light and alpha host. Require actual Deck evidence.

**BLOCKED:** native compositor transparency and unrestricted redistribution of ambiguous third-party source assets. Neither is solved by this document. Current eight-angle hero is not an adequate close-up end state.

**FUTURE:** deep wildlife ecology, ships, visitors, social worlds, full architectural generation, long offline expeditions and commerce.

**REJECTED:** stat inflation as “infinite builds”; 2,048 recolors passed off as finished art; literal reference screenshot at every angle; 20ms parry windows in 100ms simulation; destructive auto-merging; granting tools to make native footage look good; a second simulator for the desktop pet; screenshot-only transparency; copying franchise props under the word “spoof.”

**Two important conflicts:** The tiny far globe with a hero 70–100% its diameter is an expressive representation, incompatible with invariant visual scale for a human-sized house. Use one logical world with a documented Glance presentation transform applied to the actor AND active contact group; blend to physical Watch scale. Never resize just the actor while seated. Second, exact square composition cannot occupy a 460×240 landscape frame unchanged. Preserve landmark relationships and value hierarchy at Watch, and supply a square composition comparison separately; do not silently crop out half the target to claim a match.

**Unproven:** the proposed combat balance against real players; all catalog combinations; material rendering cost; three-year unattended stability; owner art acceptance; current receiver availability. Mathematical examples are sanity checks, not playtesting. Names are newly composed design text, not a legal uniqueness guarantee.
