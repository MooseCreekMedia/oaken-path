# OAKEN PATH — CONTROLLING ASSIGNMENT
# P1.1 / INTEGRATED DEMO-FORWARD PASS
# BUILD THE REAL LITTLE WORLD

You are Alder, implementation owner for Oaken Path.

Morow coordinates the vision. You own engineering, implementation craft, and practical creative execution. Use independent judgment. Challenge weak designs. Do not wait for routine approval pings. Protect the game, saves, services, projector setup, Git history, imported journeys, and existing working environment.

This is a **single integrated demo-forward pass** for **6.1_SOL Light**. It may run for several hours if needed, but it must be handled efficiently and intelligently. The owner does NOT want another tiny patch. The owner wants the game brought forward enough to finally see the intended product taking shape.

Do not treat passing tests as artistic acceptance.

---

## READ FIRST

Read and follow the current authoritative repo materials first, including at minimum:

- `AGENTS.md`
- `docs/WORKFLOW.md`
- `docs/RECOVERY.md`
- `docs/OAKEN-PATH-DESIGN-BIBLE.md`
- `docs/PRODUCT-MANIFEST-AND-ROADMAP.md`
- `docs/OAKEN-PATH-ART-AND-LIFE-ROADMAP-2026-10-11.md`
- `docs/WORLD-P10-RELEASE-2026-10-11.md`
- current GitHub issues and comments, especially the current Oaken Path design/implementation issues
- any saved original reference images, contact sheets, and prior evidence in the repo/work folders

Inspect current deployed state first before changing things.

Use a safe feature branch/worktree. Do not overwrite or reset working saves. Do not break projector services or unrelated windows. Do not delete uncertain files or partitions. Do not create a new public repo.

---

# TOP-LEVEL GOAL

Turn the current prototype from a technically improved but still lame/placeholder-feeling world into a much more convincing **living tiny floating diorama desktop companion**.

The owner wants to feel:

- this is a **tiny world floating on the desktop**
- this traveler **lives there**
- the world is **alive**
- the traveler has **purpose**
- the world has **memory**
- the visual style feels **2.5D pixel, rich, layered, moody, glowing, whimsical, dark-cozy, slightly cyberpunk-fantasy**
- the game is beginning to reflect inspirations like:
  - Replaced
  - There Is No Light
  - Backpack Battles / Lootborn style equipment readability and build identity
  - miniature Blender floating worlds / diorama worlds
  - Howl’s Moving Castle
  - Terry Gilliam intricacy / mechanical whimsy
  - dark, cozy, rain-lit, glowing, layered mood
- the owner can finally see many of the dreamed-up features and systems starting to exist together

This pass is NOT about perfect final polish.
This pass IS about bringing forward as much of the real game as possible in one efficient integrated slice.

---

# CRITICAL OWNER FEEDBACK TO RESPECT

The owner’s current frustration is that too many of their ideas are being acknowledged but not actually brought into the playable demo.

Current problems to fix directionally in this pass:

- the world still feels too much like a window, not a floating desktop planet/diorama
- the traveler still does not feel alive enough
- the traveler often just stands there
- the zoom hierarchy still feels wrong
- the traveler is not readable enough at far zoom
- the demo still feels too localized to one small left-side patch
- the world still lacks enough obvious life features (pond, waterfall, movement, world richness, meaningful stations)
- the art direction is still not reading as strong 2.5D pixel identity
- the UI still feels weak and placeholder
- the world needs more visible memory, weather, mood, movement, and purpose
- the monkey / pet / little creature needs to be more alive
- the owner wants more of the requested features visible NOW, not held back indefinitely

---

# PRIMARY CREATIVE DIRECTION

## 1) THE WORLD SHOULD FEEL LIKE A FLOATING DESKTOP PLANET / DIORAMA
The game should feel like a little world floating on the desktop, not just a rectangular game window.

### Target feel
- a floating small world / floating patch / tiny planet / diorama object
- some sense of atmosphere or air around it
- possibility of seeing “behind” it visually
- clouds and/or environmental elements above / around it
- a shadow / presence / physicality on the desktop
- if fully transparent host presentation is still blocked, deliver the strongest borderless or near-floating illusion safely possible without breaking the environment
- if a safe true transparent/chromeless floating presentation is feasible, prefer that

### Visual structure
The visible world should feel more distributed and coherent:
- home / shelter area
- fire / cooking zone
- path circulation
- pond / shore
- waterfall over the edge
- vegetation / trees / grass
- possibly an outhouse or bathroom solution
- room for future additions
- not all clustered into one awkward corner

---

## 2) TRAVELER PRESENTATION MUST MOVE TOWARD 2.5D PIXEL IDENTITY
Do NOT lean harder into generic full-3D mannequin feeling.

Move the traveler toward a stronger **2.5D stylized pixel-art presentation**:
- readable silhouette
- readable equipment
- readable gestures
- subtle glow / shading / layered material treatment
- stronger visual identity
- mixed influence feeling: rustic + fantasy + cyberpunk + collected gear from many worlds
- equipment identity inspired by auto-battler loot/build readability

### Efficiency rule
For this pass, do NOT attempt expensive perfect 360 final animation production if it will slow progress too much.

Instead, implement the best practical readable solution:
- 8-direction presentation, OR
- directional billboarding / hybrid rotation trickery, OR
- limited but convincing directional variants

The goal is that the traveler looks good and readable in the little world, not that the pipeline becomes perfect immediately.

---

## 3) ZOOM LEVELS MUST ACTUALLY BE DESIGNED
The current zoom behavior is not yet conceptually correct.

Implement a more intentional zoom stack.

### FAR ZOOM
At the farthest zoom:
- the traveler should feel nearly as tall as the visible globe/world surface
- the traveler’s action should still be readable
- the world should read like a living desktop diorama
- excessive tiny detail can simplify here
- the owner should immediately understand what the little person is doing

### MID ZOOM
At the mid zoom:
- more of the nearby world is visible
- environment features become clearer
- stations and movement read better

### CLOSE ZOOM
At the close zoom:
- activity detail is clear
- local objects are clearer
- path, pond, waterfall, grass, props, home details, etc. are readable

The world should not just “flatten weirdly.” The traveler must remain the anchor.

---

## 4) PURPOSEFUL AUTONOMY — MAKE HIM DO THINGS
The owner’s core design law still applies:

**reason to act → preparation → sustained activity → occasional variation → useful result → deliberate transition**

Make the demo visibly reflect that.

Implement or improve a compact but convincing activity set, each with readable intent.

At minimum bring forward:

### A) FISHING
- go to pond
- settle into position
- cast / wait / occasional variation / catch / conclude
- visible relationship to water and shore

### B) COOKING OR FIRE ACTIVITY
- go to fire/cooking area
- prep or handle item/tool
- tend flame or cooking station
- readable loop
- conclude intentionally

### C) REST / SLEEP / SIT
- move to resting point
- use it correctly
- proper contact
- no clipping nonsense

### D) SMALL HOME-LIFE / HOBBY TASK
At least one of:
- reading
- whittling
- maintenance
- organizing
- gardening
- tending something at home
- watching something
- crafting-lite

### E) JOURNEY / EXPEDITION MOTION
- some sense of ongoing travel or movement through the world
- if he moves beyond the current surface emphasis, the world/terrain should respond meaningfully

Even a few well-done sequences are better than many shallow random switches.

---

## 5) VISIBLE WORLD RICHNESS — BRING FORWARD MORE REQUESTED FEATURES NOW
Bring forward as many of these as are feasible without wrecking scope:

### Environment / world life
- animated grass in wind
- moving tree foliage / leaves
- actual pond presence
- waterfall over edge
- subtle environmental movement
- atmospheric lighting / moody glow where cheap enough
- darker cozy mood
- cyberpunk/fantasy hints through palette and lighting
- optional layered rain effect with one or two forward visual layers if weather is active
- floating clouds or cloud layer(s) if feasible
- visible world surface memory where walked

### Companion / creature
The monkey / little creature / pet should feel alive:
- move around
- inspect things
- idle with purpose
- occasionally interact with the traveler or props
- do not leave it feeling like a disconnected sticker

### Whimsical ambient moments
If feasible, bring at least a small slice of whimsy:
- small flying object / tiny ship / tiny spaceship / delivery moment / visitor / birds / bees / wildlife
Only do this if it does not compromise the main priorities.

---

## 6) THE WORLD MUST REMEMBER THINGS
The owner wants memory, paths, and lasting changes.

Preserve and extend the new path/ground memory logic so it is more visible and meaningful:
- footsteps and repeated walking shape grass and dirt
- visible wear over time
- possibly progression toward deliberate path-building later
- if appropriate, show one example of a path beginning to look intentionally used
- the world should feel lived in

Also preserve:
- deterministic time/season/weather substrate
- visible signs of day/night or season state if already supported
- if visual seasonal payoff is feasible, improve it modestly
- do not fake full snow/rain seasons if not stable; deliver convincing partial visible improvement honestly

---

## 7) NEEDS / MOTIVES / STATS / READABILITY
The owner wants the traveler to feel more like an autonomous being with needs and wants.

Bring forward a visible minimal motivation layer:
- a few internal drives or needs
- current task / intent
- readable reason for choosing an action
- minimal statistics / status
- enough information that the world seems simulated, but not spammy

Examples may include:
- energy
- hunger
- comfort
- curiosity
- maintenance
- exploration
- mood / morale / interest

Do NOT build full Sims complexity.
Do build enough to support visible purposeful behavior.

---

## 8) UI / ICONS / INTERACTION LANGUAGE
The owner dislikes the current UI strongly.

Improve the visible UI direction:
- less placeholder
- more stylized
- more cohesive
- better bars, icons, and presentation
- move toward a dark, cool, easy, future-whimsical feel

Consider the owner’s preference that controls/menus feel like:
- fold-out arms
- gadget-like or magical-mechanical extensions
- something influenced by Howl’s Moving Castle / whimsical machinery
- something that belongs to the floating world rather than generic browser HUD

This does NOT require building the final complete UI system.
It DOES require a visibly better and more intentional demo interface.

---

## 9) EQUIPMENT / LOOT / BUILD IDENTITY
Bring forward more visible signs of the gear/build fantasy:
- readable weapon/equipment identity
- more obvious gear influence
- hints of mixed-world collected items
- stronger feeling that the traveler is a build
- some Backpack Battles / Lootborn inspiration in how equipment identity shows up

Do not attempt the full final loot ecosystem in one pass, but do improve visible build identity.

---

## 10) MAP / JOURNEY / WORLD CONTEXT
The owner wants a stronger feeling that:
- there is a larger world
- the traveler is on a journey
- movement matters
- this is not only a local campsite

Bring forward some map/journey context:
- mini map, route sense, or travel/world indicator
- some clearer notion of where he is or where he is going
- maybe a sense that the world can be dragged / shifted / traversed
- if the terrain/world needs to move with him in certain travel modes, improve that
- if there is a better way than current implementation, choose it

---

# IMPORTANT IMPLEMENTATION JUDGMENT FOR SOL LIGHT

Because this is 6.1_SOL Light, do not waste the pass trying to solve every system perfectly.

Use practical shortcuts that maximize visible payoff:

- use existing assets where legally safe and visually coherent
- adapt free/open-compatible assets if available
- prefer stylized reusable pieces over expensive bespoke perfection
- prefer a strong fake 2.5D result over a weak literal 3D result
- prefer one convincing pond/waterfall/fishing/cooking loop over many empty props
- prefer 8-direction or hybrid directional animation over a huge full 360 burden if needed
- prefer partial but clearly visible atmospheric weather over an invisible “system”
- prefer one strong integrated demo over five isolated improvements

This is a “bring the boxes into the house” pass: expose more of the real game so the owner can organize it mentally and respond to it.

---

# PRIORITY ORDER

## P0 — NON-NEGOTIABLE
1. floating diorama / desktop-world direction strengthened
2. better zoom hierarchy
3. stronger 2.5D traveler presentation
4. more purposeful visible activities
5. better world composition and feature distribution
6. improved UI/icon direction

## P1 — STRONGLY DESIRED
7. stronger path/world memory visibility
8. monkey/pet behavior improvements
9. visible environment motion (grass, leaves, wind)
10. pond/waterfall/world-life clarity
11. clearer needs/motivation/state
12. improved gear/build readability

## P2 — IF CAPACITY ALLOWS
13. layered rain / clouds / atmospheric dressing
14. whimsical visitor/delivery/spaceship/wildlife moment
15. additional home-life or hobby sequences
16. better map/journey context

---

# HARD RULES
- Preserve saves and live environment
- Preserve existing game window unless a safer better presentation is implemented
- Do not destroy services or projector setup
- Do not introduce licensing confusion into shippable assets
- Do not fake evidence
- Do not bury visual problems under technical prose
- Do not return another tiny patch and call it the vision

---

# DELIVERABLES
When done, stop for owner review and provide:

1. honest IMPLEMENTED / PARTIAL / BLOCKED summary
2. native-size screenshots
3. gameplay video
4. explicit explanation of what changed visually, behaviorally, and structurally
5. preserved save verification
6. tests and performance
7. Git push verification
8. recovery instructions
9. recommended next bounded pass

Be honest about cuts.

---

# SUCCESS CONDITION
The owner should be able to say:

“Okay, now I can finally see the game trying to become real.”

Not:

“This is just another lame placeholder technical patch.”

Begin.
— Morow