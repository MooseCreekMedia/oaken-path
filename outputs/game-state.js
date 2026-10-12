"use strict";
// Isolated previews share a named browser lock, never two simulation/save owners.
const livingPreview=typeof location!=='undefined'&&String(location.search||'').includes('living-preview');
if(livingPreview){globalThis.AcrePreviewOwner=false;if(globalThis.navigator?.locks)navigator.locks.request('oaken-living-preview-owner',{ifAvailable:true},lock=>{if(!lock){document.title='Oaken Path — Preview already running';return;}globalThis.AcrePreviewOwner=true;return new Promise(()=>{});});}
const $ = (id) => document.getElementById(id),
  KEY = "oaken-path-v1";
let c = $("view");
const names = [
  "Ember wand",
  "Moss charm",
  "Moon bell",
  "Glass thorn",
  "Rain compass",
  "Cinder ring",
];
const colors = ["#b9c4b4", "#79c986", "#72bafa", "#c296ee", "#f2c365"];
const rarity = ["Common", "Uncommon", "Rare", "Epic", "Legendary"];
const isDemo =
  typeof location !== "undefined" &&
  String(location.search || "").includes("demo=fresh");
const fixtureStorage = new Map();
const gameStorage = isDemo
  ? {
      getItem: (key) => fixtureStorage.get(key) || null,
      setItem: (key, value) => fixtureStorage.set(key, String(value)),
    }
  : localStorage;
let s = {
  v: 1,
  t: 0,
  step: 0,
  hp: 100,
  wood: 0,
  rooms: 0,
  kills: 0,
  bag: [
    {
      id: 1,
      archetype: "hedge-knife",
      r: 0,
      star: 1,
      origin: "starter",
      affixes: [],
    },
    {
      id: 2,
      archetype: "hedge-knife",
      r: 0,
      star: 1,
      origin: "starter",
      affixes: [],
    },
    {
      id: 3,
      archetype: "hedge-knife",
      r: 0,
      star: 1,
      origin: "starter",
      affixes: [],
    },
    {
      id: 4,
      archetype: "scout-cap",
      r: 0,
      star: 1,
      origin: "starter",
      affixes: [],
    },
  ],
  equipped: 1,
  next: 5,
  phase: "walk",
  timer: 0,
  enemy: 0,
  enemyMax: 0,
  paused: false,
};
// Keep the pre-polish document once, independently of the rolling backup.
try {
  const raw = gameStorage.getItem(KEY);
  if (raw && !gameStorage.getItem(KEY + "-pre-polish"))
    gameStorage.setItem(KEY + "-pre-polish", raw);
} catch {}
const freshState = JSON.stringify(s);
const loaded = { state: null, recovered: false, invalid: false };
function initializeSave(state, migrateLegacy = false) {
  s = { ...JSON.parse(freshState), ...(state || {}) };
  s.v = 2;
  s.runs ??= {};
  try {
    if (migrateLegacy && !gameStorage.getItem("wayfarer-acre-imported")) {
      const old = JSON.parse(gameStorage.getItem("little-acre-v1"));
      if (old) {
        s.food = old.food || 4;
        s.wood += old.wood || 0;
        s.plots = old.plots || [];
        s.decor = old.decor || [];
      }
      gameStorage.setItem("wayfarer-acre-imported", "1");
    }
  } catch {}
  s.appearance ??= { skin: "#d1af87", hair: "#715842" };
  s.gear ??= state ? {} : { weapon: 1, head: 4 };
  s.overflow ??= [];
  s.materials ??= { scrap: 0 };
  s.autoSalvage ??= -1;
  s.food ??= 4;
  s.energy ??= 100;
  s.reducedMotion ??= false;
  s.plots ??= [];
  s.decor ??= [];
  s.routeStep ??= 0;
  s.worldSeconds ??= 9 * 3600;
  s.clockStamp ??= Date.now();
  s.clockSpeed ??= 60;
  globalThis.AcreWorldClock?.init(s,Date.now(),true);
  globalThis.AcreGroundMemory?.init(s);
  s.progression ??= AcreProgression.create(s.kills * 15);
  s.encounterSerial ??= 0;
  s.rewards ??= [];
  s.routeId ??= "fellowship-echo";
  s.checkpoints ??= {};
  s.rune ??= null;
  s.trophies ??= [];
  s.echoChoice ??= null;
}
initializeSave(null);
let campTime = 0,
  autoCamp = false;
const ENDING = {
  keep: { damage: 4, recovery: 0.7 },
  release: { damage: 0, recovery: 1.35 },
};
function ending() {
  return ENDING[run().choice] || { damage: 0, recovery: 1 };
}
let camera = "shoulder";
let mode = "camp",
  logs = ["The cottage lantern lights your first steps."],
  flash = 0;
let journey = null,
  catalog = [],
  pet = { kind: "monkey", hat: "none", color: "#84b6a3" },
  routeReady = false;
let lastReward = null,
  rewardUntil = 0;
function perk(id) {
  return AcreProgression.rank(s.progression, id);
}
function growthUI() {
  const p = s.progression;
  $("xpSummary").textContent =
    "Level " +
    p.level +
    " · " +
    p.xp +
    "/" +
    AcreProgression.need(p.level) +
    " XP · " +
    p.points +
    " unspent points";
  $("xpBar").value = p.xp;
  $("xpBar").max = AcreProgression.need(p.level);
  $("perkList").replaceChildren(
    ...AcreProgression.PERKS.map((d) => {
      let b = document.createElement("button");
      b.textContent =
        d.icon + " " + d.name + " " + perk(d.id) + "/" + d.cap + " · " + d.text;
      b.disabled = p.points < 1 || perk(d.id) >= d.cap;
      b.onclick = () => {
        if (AcreProgression.assign(p, d.id)) {
          save();
          growthUI();
          ui();
        }
      };
      return b;
    }),
  );
  $("rewardList").replaceChildren(
    ...s.rewards.map((r) => {
      let d = document.createElement("div");
      d.style.setProperty(
        "--c",
        r.rarity === null ? "#80927c" : colors[r.rarity],
      );
      d.textContent =
        r.name +
        " · +" +
        r.xp +
        " XP · " +
        (r.item
          ? rarity[r.rarity] + " " + r.item
          : r.full
            ? "Satchel full"
            : "No gear");
      return d;
    }),
  );
}
function resolveEncounter(kind) {
  const r = run(),
    pending = r.pending;
  if (!pending || pending.resolved) return;
  if(s.preparation?.charges>0) s.preparation.charges--;
  if(["battle","pursuit"].includes(kind)) s.defeated={until:s.t+.7,encounter:{...pending},at:pending.kind=== "pursuit"?116:211};
  pending.resolved = true;
  s.encounterSerial++;
  if (typeof AcreCamp !== "undefined" && kind === "discovery") {
    const tool = AcreCamp.discover(s, s.routeId);
    if (tool) log("Discovered camp equipment: " + tool);
  }
  s.coins = (s.coins || 0) + (pending.boss ? 15 : ["battle", "pursuit"].includes(kind) ? 3 : 1);
  if (pending.job === "noodle-shift") { s.coins += 8; log("Noodle shift complete · +8 coins"); }
  let counter = 0;
  const rng = () => JourneyEngine.random(pending.id + ":reward", counter++);
  const result = AcreProgression.reward(
    s.progression,
    kind,
    spot()?.index || 0,
    rng,
  );
  s.dryStreak = result.dropped ? 0 : (s.dryStreak || 0) + 1;
  if (s.dryStreak >= 8) {
    result.dropped = true;
    result.rarity = 0;
    s.dryStreak = 0;
  }
  if (pending.boss) { result.dropped = true; result.rarity = Math.max(2,result.rarity||0); }
  let item = result.dropped ? drop(result.rarity) : null;
  const row = {
    name: s.encounterName || kind,
    xp: result.xp,
    item: item?.name || null,
    rarity: item ? item.r : null,
    full: result.dropped && !item,
  };
  s.rewards.unshift(row);
  s.rewards = s.rewards.slice(0, 20);
  lastReward = { ...row, visualItem: item, levels: result.levels };
  rewardUntil = s.t + 5;
  if (result.levels)
    log("Level " + s.progression.level + "! Spend your new perk points.");
  r.cursor++;
  s.routeStep = r.cursor;
  r.pending = null;
  r.state =
    r.cursor >= spot().total
      ? "complete"
      : r.campRequested || r.cursor % 4 === 0
        ? "camp"
        : "reward";
  s.timer = 0;
  s.phase = "walk";
  if (r.state === "camp" || r.state === "complete") {
    mode = "camp";
    autoCamp = r.state === "camp" && !r.campRequested;
    r.campRequested = false;
    r.autoCamp = autoCamp;
    campTime = 0;
    selectCampSite();
    s.phase = "walk";
  s.campActionStamp = -1;
  s.campTask = null;
  }
  save();
  if ($("growth").open) growthUI();
}
function itemName(i) {
  return AcreInventory.view(i)?.name || names[i?.n] || "Relic";
}
function run() {
  return (s.runs[s.routeId] ??= {
    cursor: 0,
    state: "camp",
    timer: 0,
    pending: null,
    choice: null,
    seed: journey?.seed || s.routeId,
  });
}
function spot() {
  return journey ? JourneyEngine.locate(journey, run().cursor) : null;
}
function bonus() {
  const e = AcreInventory.effects(s);
  if(s.preparation?.charges>0 && s.preparation.item===s.equipped) e.damage=(e.damage||0)+1;
  return {
    damage: (e.damage || 0) * 2,
    ward: (e.guard || 0) + (e.ward || 0),
    heal: e.healing || 0,
    food: (e.scavenger || 0) + (e.food || 0),
    ...e,
  };
}
function atlas() {
  if (!journey) return;
  $("routeInfo").textContent =
    journey.title +
    " · " +
    spot().stage.name +
    " · " +
    s.routeStep +
    "/" +
    spot().total +
    " steps · " +
    (spot().stage.story || "");
  $("routes").replaceChildren(
    ...catalog.map((j) => {
      let b = document.createElement("button");
      b.textContent = j.title;
      b.onclick = () => enter(j);
      return b;
    }),
  );
  $("decision").hidden = !spot().complete || !!s.echoChoice;
}
function enter(j) {
  if(journey&&journey.id!==j.id&&s.lifeDay){s.lifeDay.enabled=false;s.lifeDay.outing=null;}
  if (journey) save();
  journey = j;
  s.routeId = j.id;
  const r = run();
  s.routeStep = r.cursor;
  s.timer = r.timer;
  s.phase = r.pending
    ? ["battle", "pursuit"].includes(r.pending.kind)
      ? "battle"
      : r.pending.kind
    : "walk";
  s.enemy = r.pending?.enemy || 0;
  s.enemyMax = r.pending?.enemyMax || 0;
  s.encounterName = r.pending?.name || "";
  s.echoChoice = r.choice;
  mode = r.state === "camp" || r.state === "complete" ? "camp" : "journey";
  autoCamp = r.state === "camp" && r.autoCamp === true;
  campTime = r.campTime || 0;
  if (mode === "camp") selectCampSite();
  save();
  inventorySignature = "";
  ui();
  atlas();
  $("dreams").close();
}
async function loadJourneys() {
  try {
    AcreInventory.configure(await (await fetch("/item-catalog.json")).json());
    Object.assign(loaded, AcrePersistence.load(gameStorage));
    if (loaded.invalid)
      throw Error(
        "Saved data failed validation. Restore a valid backup; existing data is untouched.",
      );
    initializeSave(loaded.state, true);
    catalog = await Promise.all(
      ["/fellowship-echo.json", "/neon-tidelands.json", "/oz-book-road.json", "/cinder-orchard.json"].map(async (u) =>
        AcreInventory.validateJourney(
          JourneyEngine.validate(await (await fetch(u)).json()),
        ),
      ),
    );
    try {
      for (const j of [
        ...(s.importedJourneys ??
          JSON.parse(gameStorage.getItem("acre-journeys") || "[]")),
      ])
        if (!catalog.some((a) => a.id === j.id))
          catalog.push(
            AcreInventory.validateJourney(JourneyEngine.validate(j)),
          );
    } catch {}
    journey = catalog.find((j) => j.id === s.routeId);
    if (!journey) {
      log("Saved route unavailable; its progress is preserved in the atlas.");
      journey = catalog[0];
    }
    s.routeId = journey.id;
    routeReady = true;
    enter(journey);
    atlas();
  } catch (e) {
    log("Journey files unavailable. Resting safely: " + e.message);
    $("atlasNote").textContent = e.message;
  }
}
async function companion(recall = false) {
  pet = {
    kind: $("petKind").value,
    hat: $("petHat").value,
    color: $("petColor").value,
    kills: s.kills,
    ...(recall ? { recall: Date.now() } : {}),
  };
  try {
    const r = await fetch("/companion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pet),
    });
    if (!r.ok) throw Error();
    pet = await r.json();
    $("petHat").value = pet.hat;
    $("atlasNote").textContent = recall
      ? "Companion recalled to the movie edge."
      : "Companion updated in the game and on the desktop.";
  } catch {
    $("atlasNote").textContent =
      "Desktop companion unavailable; please try again.";
  }
}
setInterval(
  () =>
    fetch("/companion.json")
      .then((r) => r.json())
      .then((p) => {
        pet = p;
        if (!$("dreams").open) {
          $("petKind").value = p.kind;
          $("petHat").value = p.hat;
          $("petColor").value = p.color;
        }
      })
      .catch(() => {}),
  3000,
);
loadJourneys();
fetch("/companion.json")
  .then((r) => r.json())
  .then((p) => {
    pet = p;
    $("petKind").value = p.kind;
    $("petHat").value = p.hat;
    $("petColor").value = p.color;
  })
  .catch(() => {});
function worldTime() {
  if(s.worldClock)return s.worldClock.seconds;
  return (
    s.worldSeconds +
    (s.paused
      ? 0
      : (Math.max(0, Date.now() - s.clockStamp) / 1000) * s.clockSpeed)
  );
}
function syncClock() {
  if(s.worldClock)s.worldClock.stamp=Date.now();
  s.worldSeconds = worldTime();
  s.clockStamp = Date.now();
}
function save() {
  if(livingPreview&&!globalThis.AcrePreviewOwner)return;
  if (!routeReady) return;
  syncClock();
  try {
    if (journey) {
      const r = run();
      r.timer = s.timer;
      r.choice = s.echoChoice;
      r.autoCamp = autoCamp;
      r.campTime = campTime;
      if (r.pending) r.pending.enemy = s.enemy;
    }
    AcrePersistence.save(gameStorage, s);
  } catch {
    log("Save could not be written. Export your save to keep this journey.");
  }
}
function log(t) {
  logs.unshift(t);
  logs = logs.slice(0, 12);
}
function relic() {
  return AcreInventory.view(s.bag.find((i) => i.id === s.equipped));
}
function power(i) {
  if (i?.power !== undefined) return i.power + i.star * i.star * 2;
  return i ? 3 + ((i.n ?? 0) + 1) * 0.7 + i.r * 2 + i.star * i.star * 2 : 3;
}
function attack() {
  return Math.round(
    6 +
      power(relic()) +
      Math.min(6, s.rooms) +
      bonus().damage +
      perk("bladecraft") * 2 +
      ending().damage + (s.campKit?.tools.includes('lamp') && spot()?.stage.biome === 'cavern' ? 3 : 0),
  );
}
function drop(rolledRarity) {
  const pending = run().pending;
  let n = 0;
  const rng = () => JourneyEngine.random(pending.id + ":item", n++);
  const i = AcreInventory.roll(
      journey,
      spot().stage,
      rolledRarity,
      s.next++,
      rng,
      pending,
    ),
    result = AcreInventory.add(s, i),
    v = AcreInventory.view(i);
  if (result === "overflow")
    log(
      "Full pack: reward in overflow. Oldest overflow becomes scrap after 30.",
    );
  if (result === "salvaged") log("Auto-salvaged " + v.name);
  if (!s.trophies.some((t) => t.key === v.key))
    s.trophies.push({
      key: v.key,
      name: v.name,
      kind: v.kind,
      visual: v.visual,
      glow: v.glow,
    });
  return { ...v, name: v.name };
}

function selectCampSite() {
  const where = spot();
  if (!where) return;
  const key = s.routeId + ":" + run().seed + ":" + run().cursor;
  if (s.campSite?.key === key) return;
  const biome = where.stage.biome;
  const candidates=where.stage.campSites || [{kind:biome === "cavern" ? "shelter" : "clearing",water:biome === "river",name:"Roadside rest"}];
  const selected=candidates[Math.floor(JourneyEngine.random(key,17)*candidates.length)];
  s.campSite = { key, kind: selected.kind, water: selected.water, biome };
}
function setCamp(automatic = false) {
  if(s.lifeDay?.outing){s.lifeDay.outing.returning=true;log('Returning to the same home.');return false;}
  const r = run();
  if (r.pending) {
    r.campRequested = true;
    log("Camp requested · finishing this encounter first.");
    save();
    return false;
  }
  mode = "camp";
  if (r.state !== "complete") r.state = "camp";
  autoCamp = automatic && r.state !== "complete";
  r.autoCamp = autoCamp;
  campTime = 0;
  selectCampSite();
  s.phase = "walk";
  s.campActionStamp = -1;
  s.campTask = null;
  save();
  return true;
}
function continueJourney() {
  if(s.lifeDay?.outing){s.lifeDay.outing.returning=true;log('Returning home · Continue starts the expedition once home.');return;}
  if(s.lifeDay)s.lifeDay.enabled=false;
  const r = run();
  if (r.state === "complete") {
    mode = "camp";
    atlas();
    $("atlasNote").textContent = "Expedition complete. Choose another destination or repeat this path with your current gear.";
    openLivePanel("dreams");
    return;
  }
  if(mode==="journey"){s.paused=false;r.campRequested=false;save();return;}
  if (s.paused) {
    s.paused = false;
  }
  mode = "journey";
  r.campRequested = false;
  if (!r.pending) {
    r.state = "packing";
    s.timer = 0;
    const from=s.campTask;
    s.campTask={phase:from?'finish':'work',action:from?.action||'unpack',elapsed:0,x:from?.x??92,y:from?.y??156,path:from?(globalThis.AcreCampLayout?.route([from.x,from.y],[92,156])||[[from.x,156],[92,156]]):[]};
  }
  autoCamp = false;
  r.autoCamp = false;
  if (typeof AcreCamp !== "undefined") AcreCamp.consume(s);
  save();
}
function addResource(key, amount) {
  const limit = key === "food" ? 999 : 9999;
  const before = s[key] || 0;
  s[key] =
    before >= limit ? before : Math.min(limit, before + Math.max(0, amount));
  return s[key] - before;
}

// Completion records are independent of the active run and its reward ledger.
function repeatExpedition() {
  const previous = run();
  if (previous.state !== "complete") return false;
  s.expeditions ??= {};
  const record = s.expeditions[s.routeId] ??= { count: 0, kept: 0, returned: 0, recent: [] };
  record.count++;
  if (previous.choice === "keep") record.kept++;
  if (previous.choice === "release") record.returned++;
  record.recent.push({ seed: previous.seed || journey.seed || journey.id, choice: previous.choice, cursor: previous.cursor });
  record.recent = record.recent.slice(-32);
  s.runs[s.routeId] = { cursor: 0, state: "travel", timer: 0, pending: null,
    choice: null, seed: String(journey.seed || journey.id).slice(0,160) + ":expedition:" + record.count, autoCamp: false };
  s.routeStep = 0; s.timer = 0; s.echoChoice = null; s.phase = "walk";
  mode = "journey"; autoCamp = false; s.paused = false;
  save(); atlas(); $("dreams").close();
  return true;
}

let cachedEncounterRoute;
function encounterRoute() {
  const seed=run().seed||journey.seed;
  if(!cachedEncounterRoute||cachedEncounterRoute.seed!==seed||cachedEncounterRoute.id!==journey.id)cachedEncounterRoute={...journey,seed};
  return cachedEncounterRoute;
}
