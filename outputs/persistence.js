(function (root) {
  "use strict";
  const KEY = "oaken-path-v1",
    BACKUP = KEY + "-backup";
  const object = (x) =>
    x !== null && typeof x === "object" && !Array.isArray(x);
  const nonnegative = (x) => Number.isFinite(x) && x >= 0;
  const id = (x) => Number.isSafeInteger(x) && x >= 0;
  const choice = (x) => x == null || ["keep", "release"].includes(x);
  const slots = ["weapon", "head", "outfit", "pack", "trinket", "rune"];
  function requireValue(ok, label) {
    if (!ok) throw Error("Invalid " + label);
  }
  function item(i) {
    requireValue(
      object(i) &&
        id(i.id) &&
        Number.isInteger(i.r) &&
        i.r >= 0 &&
        i.r <= 4 &&
        Number.isInteger(i.star) &&
        i.star >= 1 &&
        i.star <= 3,
      "item",
    );
    for (const key of ["power", "seed", "n"])
      if (i[key] !== undefined)
        requireValue(nonnegative(i[key]), "item " + key);
    for (const key of [
      "archetype",
      "origin",
      "name",
      "key",
      "kind",
      "visual",
      "perk",
    ])
      if (i[key] !== undefined)
        requireValue(
          typeof i[key] === "string" && i[key].length <= 200,
          "item " + key,
        );
    if (i.affixes !== undefined)
      requireValue(
        Array.isArray(i.affixes) &&
          i.affixes.length <= 2 &&
          i.affixes.every((a) => typeof a === "string" && a.length <= 60),
        "affixes",
      );
    if (i.appearanceRecipe !== undefined) {
      const a=i.appearanceRecipe;
      requireValue(object(a) && a.version===1 && typeof a.silhouette==="string" && a.silhouette.length<=80 && typeof a.color==="string" && /^#[0-9a-f]{6}$/i.test(a.color) && typeof a.material==="string" && a.material.length<=80,"item appearance recipe");
    }
    if (i.attachments !== undefined) requireValue(Array.isArray(i.attachments) && i.attachments.length <= 2 && new Set(i.attachments).size === i.attachments.length && i.attachments.every(a=>["ember","frost","larder"].includes(a)), "attachments");
    if (i.favorite !== undefined)
      requireValue(typeof i.favorite === "boolean", "favorite");
  }
  function validate(s) {
    requireValue(
      object(s) &&
        [1, 2].includes(s.v) &&
        Array.isArray(s.bag) &&
        s.bag.length <= 1000 &&
        nonnegative(s.hp) &&
        s.hp <= 100,
      "save",
    );
    requireValue(
      s.overflow === undefined ||
        (Array.isArray(s.overflow) && s.overflow.length <= 30),
      "overflow",
    );
    if (s.next !== undefined)
      requireValue(id(s.next) && s.next > 0, "next item ID");
    if (s.routeId !== undefined)
      requireValue(
        typeof s.routeId === "string" &&
          /^[-a-z0-9]{1,48}$/.test(s.routeId) &&
          !["constructor", "prototype", "__proto__"].includes(s.routeId),
        "route ID",
      );
    const ids = new Set();
    for (const i of [...s.bag, ...(s.overflow || [])]) {
      item(i);
      requireValue(!ids.has(i.id), "duplicate item ID");
      ids.add(i.id);
    }
    for (const key of [
      "wood",
      "food",
      "rooms",
      "kills",
      "next",
      "routeStep",
      "worldSeconds",
      "clockStamp",
      "clockSpeed",
      "t",
      "timer",
      "enemyMax",
      "encounterSerial",
      "dryStreak",
      "chainCharge",
    ])
      if (s[key] !== undefined) requireValue(nonnegative(s[key]), key);
    for (const key of ["paused"])
      if (s[key] !== undefined) requireValue(typeof s[key] === "boolean", key);
    requireValue(
      s.clockSpeed === undefined || [20, 60].includes(s.clockSpeed),
      "clock speed",
    );
    requireValue(choice(s.echoChoice), "ending choice");
    for (const key of ["equipped", "rune"])
      requireValue(s[key] == null || id(s[key]), key);
    if (s.gear !== undefined) {
      requireValue(object(s.gear), "equipment");
      for (const [slot, value] of Object.entries(s.gear))
        requireValue(slots.includes(slot) && id(value), "equipment");
    }
    if (s.materials !== undefined) {
      requireValue(object(s.materials), "materials");
      for (const value of Object.values(s.materials))
        requireValue(nonnegative(value), "material quantity");
      requireValue(nonnegative(s.materials.scrap), "scrap");
    }
    if (s.appearance !== undefined) {
      requireValue(object(s.appearance), "appearance");
      for (const key of ["skin", "hair"])
        if (s.appearance[key] !== undefined)
          requireValue(
            /^#[0-9a-f]{6}$/i.test(s.appearance[key]),
            "appearance color",
          );
    }
    for (const key of ["rewards", "trophies", "decor"])
      if (s[key] !== undefined)
        requireValue(
          Array.isArray(s[key]) &&
            s[key].length <= 1000 &&
            s[key].every(object),
          key,
        );
    for (const r of s.rewards || [])
      requireValue(
        typeof r.name === "string" &&
          nonnegative(r.xp) &&
          (r.rarity === null ||
            (Number.isInteger(r.rarity) && r.rarity >= 0 && r.rarity <= 4)) &&
          (r.item == null || typeof r.item === "string"),
        "reward",
      );
    if (s.plots !== undefined)
      requireValue(
        Array.isArray(s.plots) &&
          s.plots.length <= 6 &&
          s.plots.every(
            (p) => object(p) && nonnegative(p.growth) && p.growth <= 100,
          ),
        "garden",
      );
    if (s.progression !== undefined) {
      const p = s.progression;
      requireValue(
        object(p) &&
          Number.isInteger(p.level) &&
          p.level >= 1 &&
          p.level <= 50 &&
          nonnegative(p.xp) &&
          Number.isInteger(p.points) &&
          p.points >= 0 &&
          object(p.perks),
        "progression",
      );
      if (p.totalXP !== undefined)
        requireValue(nonnegative(p.totalXP), "total XP");
      for (const [key, value] of Object.entries(p.perks))
        requireValue(
          [
            "bladecraft",
            "ward",
            "fortune",
            "learning",
            "foraging",
            "recovery",
          ].includes(key) &&
            Number.isInteger(value) &&
            value >= 0 &&
            value <= 10,
          "perk",
        );
    }
    if (s.checkpoints !== undefined) {
      requireValue(object(s.checkpoints), "checkpoints");
      for (const n of Object.values(s.checkpoints))
        requireValue(nonnegative(n), "checkpoint");
    }
    if(s.cinematic!==undefined){const a=s.cinematic;requireValue(object(a)&&a.version===1&&typeof a.enabled==='boolean'&&typeof a.checked==='string'&&a.checked.length<300&&nonnegative(a.cooldown)&&Array.isArray(a.journal)&&a.journal.length<=128,'cinematic state');for(const e of a.journal)requireValue(object(e)&&typeof e.id==='string'&&e.id.length<300&&typeof e.text==='string'&&e.text.length<180&&nonnegative(e.time),'journal');if(a.event!=null)requireValue(object(a.event)&&typeof a.event.id==='string'&&a.event.id.length<300&&typeof a.event.route==='string'&&a.event.route.length<=48&&nonnegative(a.event.until),'context event');}
    if(s.energy!==undefined)requireValue(nonnegative(s.energy)&&s.energy<=100,"energy");
    if(s.reducedMotion!==undefined)requireValue(typeof s.reducedMotion==='boolean',"motion preference");
    if(s.preparation!==undefined)requireValue(object(s.preparation)&&id(s.preparation.item)&&id(s.preparation.charges)&&s.preparation.charges<=3,"preparation");
    if(s.campTask!=null){const t=s.campTask;requireValue(object(t)&&['arrive','move','work','finish'].includes(t.phase)&&['unpack','walk','rest','fire','roast','cook','sleep','maintain','weave','tend','fish','pet','read'].includes(t.action)&&nonnegative(t.elapsed)&&nonnegative(t.x)&&t.x<=460&&nonnegative(t.y)&&t.y<=180&&Array.isArray(t.path)&&t.path.length<=4&&t.path.every(p=>Array.isArray(p)&&p.length===2&&p.every(n=>nonnegative(n)&&n<=460)),"camp task");}
    if(s.campTask?.workDuration!==undefined)requireValue(nonnegative(s.campTask.workDuration)&&s.campTask.workDuration>=12&&s.campTask.workDuration<=240,'activity commitment');
    if(s.campFeedback!==undefined)requireValue(object(s.campFeedback)&&typeof s.campFeedback.text==='string'&&s.campFeedback.text.length<120&&nonnegative(s.campFeedback.until),"camp feedback");
    if (s.coins !== undefined) requireValue(nonnegative(s.coins), "coins");
    if(s.worldClock!==undefined)requireValue(root.AcreWorldClock?.valid(s.worldClock),'world clock');
    if(s.homeLifeV1!==undefined)requireValue(root.AcreHomeLife?.valid(s.homeLifeV1),'connected home life');
    if(s.homeRepairV1!==undefined)requireValue(object(s.homeRepairV1)&&s.homeRepairV1.version===1&&s.homeRepairV1.feeder===true,'home feeder repair');
    if(s.homePondV1!==undefined)requireValue(object(s.homePondV1)&&s.homePondV1.version===1&&s.homePondV1.visited===true,'home pond geography');
    if(s.environmentMemoryV1!==undefined)requireValue(root.AcreGroundMemory?.valid(s.environmentMemoryV1),'ground memory');
    if(s.lifeDay!==undefined){const l=s.lifeDay;
      requireValue(object(l)&&l.version===1&&typeof l.enabled==='boolean'&&nonnegative(l.seconds)&&l.seconds<=1e12&&object(l.done)&&Object.keys(l.done).length<=80&&Object.entries(l.done).every(([k,v])=>/^\d+:(dawn|morning|afternoon|evening|night):[a-z]+$/.test(k)&&v===true)&&Number.isInteger(l.lastOuting)&&l.lastOuting>=-1,'home day');
      if(l.outing!==null){const o=l.outing;requireValue(object(o)&&['leave','hike','enter'].includes(o.stage)&&nonnegative(o.elapsed)&&nonnegative(o.travel)&&Number.isFinite(o.x)&&o.x>=0&&o.x<=25&&Number.isFinite(o.z)&&Math.abs(o.z)<=2&&nonnegative(o.offset)&&o.offset<=24&&typeof o.returning==='boolean'&&object(s.campTask)&&Array.isArray(s.campTask.path),'local outing');}
    }
    if (s.campKit !== undefined) {
      const k=s.campKit;
      requireValue(object(k) && Array.isArray(k.tools) && k.tools.length<=5 && new Set(k.tools).size===k.tools.length && k.tools.every(t=>["flint","bedroll","rod","pot","lamp"].includes(t)) && object(k.skills) && nonnegative(k.skills.fishing) && nonnegative(k.skills.cooking) && id(k.fish) && k.fish<=5 && id(k.meals) && k.meals<=5,"camp capabilities");
      if(k.skills.gardening!==undefined)requireValue(nonnegative(k.skills.gardening),"gardening XP");
      if(k.quilt!==undefined)requireValue(typeof k.quilt==='boolean',"field quilt");
    }
    if (s.campSite !== undefined) {
      const site = s.campSite;
      requireValue(object(site) && typeof site.key === "string" && site.key.length <= 500 && ["shelter", "clearing"].includes(site.kind) && typeof site.water === "boolean" && typeof site.biome === "string", "camp site");
    }
    if (s.expeditions !== undefined) {
      requireValue(object(s.expeditions), "expedition history");
      for (const [key, h] of Object.entries(s.expeditions)) {
        requireValue(!["__proto__", "constructor", "prototype"].includes(key) && object(h) && id(h.count) && id(h.kept) && id(h.returned) && h.kept + h.returned <= h.count && Array.isArray(h.recent) && h.recent.length <= 32, "expedition history entry");
        for (const r of h.recent) requireValue(object(r) && typeof r.seed === "string" && r.seed.length <= 200 && choice(r.choice) && id(r.cursor), "completed expedition");
      }
    }
    if (s.runs !== undefined) {
      requireValue(object(s.runs), "journey states");
      for (const [key, r] of Object.entries(s.runs)) {
        requireValue(
          !["__proto__", "constructor", "prototype"].includes(key) &&
            object(r) &&
            id(r.cursor) &&
            ["travel", "encounter", "reward", "camp", "complete", "packing"].includes(
              r.state,
            ) &&
            nonnegative(r.timer) &&
            choice(r.choice),
          "journey state",
        );
        if(r.presentation !== undefined){const p=r.presentation;requireValue(object(p)&&p.version===1&&typeof p.seed==='string'&&p.seed.length<=200&&nonnegative(p.distance)&&p.distance<=1e9&&id(p.legCursor)&&nonnegative(p.legProgress)&&p.legProgress<=1.000001,'world presentation');}
        if (r.campRequested !== undefined)
          requireValue(typeof r.campRequested === "boolean", "pending camp request");
        if (r.autoCamp !== undefined)
          requireValue(typeof r.autoCamp === "boolean", "camp policy");
        if (r.campTime !== undefined)
          requireValue(nonnegative(r.campTime), "camp time");
        if (r.seed !== undefined)
          requireValue(
            typeof r.seed === "string" && r.seed.length <= 200,
            "route seed",
          );
        if (r.pending?.beat !== undefined) requireValue(id(r.pending.beat), "combat beat");
        if (r.pending !== undefined && r.pending !== null)
          requireValue(
            object(r.pending) &&
              id(r.pending.cursor) &&
              r.pending.cursor === r.cursor &&
              typeof r.pending.id === "string" &&
              typeof r.pending.name === "string" &&
              [
                "battle",
                "pursuit",
                "gather",
                "shrine",
                "sanctuary",
                "discovery",
                "landmark",
              ].includes(r.pending.kind) &&
              Number.isFinite(r.pending.enemy) &&
              nonnegative(r.pending.enemyMax),
            "pending encounter",
          );
      }
    }
    if (s.importedJourneys !== undefined) {
      requireValue(
        Array.isArray(s.importedJourneys) && s.importedJourneys.length <= 16,
        "imported journeys",
      );
      const seen = new Set(["fellowship-echo", "neon-tidelands"]);
      for (const j of s.importedJourneys) {
        requireValue(
          root.JourneyEngine && root.AcreInventory,
          "journey validator unavailable",
        );
        const valid = root.JourneyEngine.validate(j);
        if (root.AcreInventory.ready())
          root.AcreInventory.validateJourney(valid);
        requireValue(!seen.has(j.id), "duplicate journey");
        seen.add(j.id);
      }
    }
    return s;
  }
  function migrate(raw) {
    const s = JSON.parse(JSON.stringify(validate(raw)));
    if (s.v === 1) {
      s.v = 2;
      s.runs = {};
      for (const [key, cursor] of Object.entries(s.checkpoints || {}))
        s.runs[key] = {
          cursor: Math.floor(cursor),
          state: "camp",
          timer: 0,
          pending: null,
          choice: null,
          autoCamp: false,
        };
      const cursor = Math.max(
        0,
        Math.floor(s.routeStep || 0) - (s.phase === "battle" ? 1 : 0),
      );
      s.runs[s.routeId || "fellowship-echo"] = {
        cursor,
        state: s.phase === "battle" ? "encounter" : "camp",
        timer: s.timer || 0,
        pending:
          s.phase === "battle"
            ? {
                id: (s.routeId || "fellowship-echo") + ":legacy:" + cursor,
                cursor,
                kind: "battle",
                name: s.encounterName || "Resumed encounter",
                enemy: s.enemy || 24,
                enemyMax: s.enemyMax || 24,
              }
            : null,
        choice: s.echoChoice || null,
        autoCamp: false,
      };
      s.migration = "v1 inventory and pending battle preserved";
    }
    s.runs ??= {};
    s.next = Math.max(
      s.next || 1,
      ...[...s.bag, ...(s.overflow || [])].map((i) => i.id + 1),
    );
    return s;
  }
  function load(storage) {
    let hadData = false;
    for (const key of [KEY, BACKUP])
      try {
        const raw = storage.getItem(key);
        hadData ||= !!raw;
        if (raw)
          return { state: migrate(JSON.parse(raw)), recovered: key === BACKUP };
      } catch {}
    return { state: null, recovered: false, invalid: hadData };
  }
  function save(storage, s) {
    validate(s);
    const text = JSON.stringify(s),
      old = storage.getItem(KEY);
    if (old)
      try {
        validate(JSON.parse(old));
        storage.setItem(BACKUP, old);
      } catch {}
    storage.setItem(KEY, text);
  }
  const api = { KEY, BACKUP, validate, migrate, load, save };
  root.AcrePersistence = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
