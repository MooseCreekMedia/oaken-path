# OAKEN PATH — CONTROLLING ASSIGNMENT
# P1.2 — ART DIRECTION RESET / WORLD COHESION PASS

Alder,

This is not a minor tweak pass. This is a **hard artistic correction pass** following owner rejection of P1.1.

## OWNER VERDICT
P1.1 is technically improved but artistically disappointing.
The owner’s direct review is:

- “It’s shit.”
- The game still does not feel like the intended world.
- The traveler still reads too much like a 3D character.
- The world still looks incoherent and placeholder-heavy.
- The whole visible game needs to move toward a unified visual identity.

This is an **art-direction-first pass**.
Do not hide behind passing tests.
Do not optimize for small safe edits if they preserve the wrong look.
Use judgment and surprise the owner in a good way.

Engineering still matters, but the core mission of this pass is:
**make Oaken Path finally look like it belongs to itself.**

---

## NON-NEGOTIABLE VISUAL DIRECTION

The visible game should feel like:

- **Bloodborne**, but transformed into a tiny autonomous desktop world
- **pixelated / 2.5D**
- **dark fantasy with cyberpunk glow**
- **meta-steampunk / whimsical machinery**
- **Howl’s Moving Castle**
- **cozy but haunted**
- **beautiful, intricate, moody, strange, collectible**
- **a tiny floating world-object you would want sitting on your desk**

This is NOT generic fantasy.
This is NOT generic 3D low-poly.
This is NOT RuneScape.
This is NOT “whatever assets fit.”

Everything visible should be re-evaluated through this style lens.

---

## CORE ART ORDER

### 1) UNIFY THE VISIBLE WORLD
The owner explicitly wants:
- even the teapot changed
- every visible object rethought
- every visible surface and prop pushed toward one coherent world

That includes at minimum:
- traveler
- monkey / companion
- shelter / home
- A-frame / greenhouse direction
- fire
- chair
- reading props
- tool props
- pond / waterfall edge
- terrain materials
- grass
- tree forms
- rocks
- path
- UI frame / bars / icons / buttons
- any visible interactive controls
- visual effects

Do not merely “improve” them. Re-style them.

---

### 2) TRAVELER MUST MOVE AWAY FROM “SMALL 3D GUY”
The owner does not want the traveler reading as a normal 3D character.

Move decisively toward:
- **2.5D**
- **pixel-art influenced rendering**
- **sprite-like readability**
- **heroic silhouette**
- **clear armor readability**
- **clear gear identity**
- **dark-cloak / hunter / traveler / scavenger / arcane-wanderer feel**

The traveler should feel like:
- a tiny Bloodborne-like wanderer
- crossed with whimsical traveling inventor / alchemist
- touched by cyberpunk glow accents
- still readable at tiny scale

If needed, use hybrid rendering tricks:
- billboarded or semi-billboarded presentation
- stylized shading
- reduced-angle presentation
- sprite-sheet or impostor logic
- baked look
- outline / faceted / pixel-filter methods
- simplified directional set

The goal is not “true 3D fidelity.”
The goal is **2.5D life and style clarity**.

---

### 3) WORLD / HOME REDESIGN
The house / shelter / home needs a stronger identity.

Preferred direction:
- **A-frame**
- ideally **A-frame inside a greenhouse frame**
- but do not force full architectural complexity if it weakens the result

Target feeling:
- portable homestead
- strange tiny greenhouse dwelling
- traveler’s life capsule
- dark whimsical mechanical charm
- hand-built but magical
- slightly Howl-ish
- something that could gradually evolve over years

It must look like a place someone could really live in.
Not a random little hut stuck on scenery.

Also improve:
- bathroom / outhouse logic if included
- pond / fishing relation
- cooking station
- sitting station
- reading nook
- path circulation

---

### 4) MAKE THE WORLD A BETTER DESKTOP OBJECT
The world must feel like a **beautiful diorama** first.

Improve:
- silhouette of the world mass
- edge treatment
- underside treatment
- visible layering and composition
- floating presence
- atmosphere / glow / weather relationship
- sense of scale
- “I want this on my desk” appeal

If true transparency is still blocked, create the most convincing “floating object” illusion possible without destabilizing the environment.

---

### 5) REWORK UI TO MATCH THE WORLD
The owner hates the current UI.

UI should feel like:
- dark
- elegant
- strange
- mechanical
- magical
- compact
- belonging to the world

Influences:
- Howl’s Moving Castle machinery
- steampunk/cyberpunk instrumentation
- gothic expedition interface
- not generic web UI

At minimum rework:
- health/stamina/state presentation
- buttons
- panel borders
- icon treatment
- typography / label feeling
- interaction affordances

The UI should feel like an extension of the artifact, not a browser overlay.

---

### 6) KEEP / EXTEND PURPOSEFUL ACTIONS
Do not lose the progress on life behaviors.

Keep and improve readable, intentional actions:
- reading
- cooking
- sitting
- moving between stations
- companion interaction
- fishing if environment allows
- deliberate transitions

But now make them feel like they belong inside the new art direction.

---

## WHAT TO PRIORITIZE

### P0 — MUST CHANGE THIS PASS
1. traveler visual identity
2. world visual identity
3. house / shelter identity
4. prop identity
5. UI identity
6. stronger 2.5D presentation
7. overall cohesion

### P1 — STRONGLY DESIRED
8. stronger path / terrain beauty
9. better grass / foliage / edge materials
10. stronger pond / waterfall composition
11. better companion look/behavior
12. better zoom readability

### P2 — IF CAPACITY ALLOWS
13. extra decorative weather atmosphere
14. stronger world underside
15. more mechanical fold-out controls
16. more visible cyberpunk glow accents
17. one especially beautiful hero shot/state

---

## IMPORTANT IMPLEMENTATION GUIDELINES

- Preserve saves, services, projector configuration and Git history.
- Do not spend the whole pass inventing new systems if the art still looks wrong.
- Use asset adaptation intelligently if legally and practically safe.
- Favor a **strong cohesive visual fake** over a technically literal but ugly implementation.
- If you must choose between more features and stronger visual identity, choose stronger visual identity.
- Avoid introducing new ugly mismatched assets just because they are available.
- This is allowed to be a bold pass. Use judgment. Replace what needs replacing.
- Do not return another timid placeholder patch.

---

## SPECIFIC OWNER EXPECTATIONS
The owner wants to open the game and feel:

- “Okay, now this is finally becoming Oaken Path.”
- “This looks like a tiny haunted cozy Bloodborne greenhouse traveler world.”
- “This guy lives here.”
- “This could evolve into all the larger systems we imagined.”
- “The style now has authority.”

Not:
- “this is still a weird demo made of mismatched parts.”

---

## DOCUMENTATION / REPORTING
When finished:

1. stop for visual review
2. clearly separate:
   - IMPLEMENTED
   - PARTIAL
   - BLOCKED
   - EXPERIMENTAL
3. explain what you changed visually and why
4. include gameplay video and native-size comparison
5. verify saves / projector / Git / tests
6. recommend the next bounded pass only after this correction is reviewed

Do not call this accepted. Artistic acceptance remains with the owner.

Begin.
— Morow