/* Data-only journey format: no code or remote assets are evaluated from imports. */
(function (root) {
  "use strict";
  const BIOMES = [
    "meadow",
    "village",
    "ruins",
    "alpine",
    "snow",
    "cavern",
    "goldwood",
    "river",
    "city",
    "neon",
  ];
  const hex = (x) => typeof x === "string" && /^#[0-9a-f]{6}$/i.test(x);
  function validate(j) {
    if (
      !j ||
      ![1, 2].includes(j.version) ||
      typeof j.id !== "string" ||
      !/^[-a-z0-9]{1,48}$/.test(j.id) ||
      ["constructor", "prototype", "__proto__"].includes(j.id) ||
      typeof j.title !== "string" ||
      j.title.length > 80
    )
      throw Error("Expected journey version 1, id and title.");
    if (!Array.isArray(j.stages) || !j.stages.length || j.stages.length > 64)
      throw Error("A journey needs 1–64 stages.");
    for (const st of j.stages) {
      if (
        typeof st.name !== "string" ||
        st.name.length > 80 ||
        !BIOMES.includes(st.biome) ||
        !Number.isInteger(st.steps) ||
        st.steps < 2 ||
        st.steps > 1000 ||
        !Array.isArray(st.palette) ||
        st.palette.length !== 2 ||
        !st.palette.every(hex)
      )
        throw Error("Invalid stage name, biome, steps or two-color palette.");
      if (
        !Array.isArray(st.encounters) ||
        !st.encounters.length ||
        st.encounters.length > 20
      )
        throw Error("Each stage needs encounters.");
      for (const e of st.encounters)
        if (
          ![
            "battle",
            "gather",
            "shrine",
            "discovery",
            "pursuit",
            "sanctuary",
            "landmark",
          ].includes(e.kind) ||
          typeof e.name !== "string" ||
          e.name.length > 100 ||
          !Number.isFinite(e.weight) ||
          e.weight <= 0 ||
          e.weight > 100
        )
          throw Error("Invalid encounter.");
    }
    if (!Array.isArray(j.loot) || !j.loot.length || j.loot.length > 100)
      throw Error("Journey needs 1–100 loot definitions.");
    for (const i of j.loot)
      if (
        typeof i.key !== "string" ||
        !/^[-a-z0-9]{1,60}$/.test(i.key) ||
        typeof i.name !== "string" ||
        i.name.length > 80 ||
        !["staff", "blade", "charm", "bracers", "rune"].includes(i.kind) ||
        !Number.isInteger(i.rarity) ||
        i.rarity < 0 ||
        i.rarity > 4 ||
        !Number.isFinite(i.power) ||
        i.power < 0 ||
        i.power > 100 ||
        !hex(i.glow) ||
        !["damage", "healing", "food", "ward"].includes(i.perk)
      )
        throw Error("Invalid loot definition.");
    for (const st of j.stages)
      for (const e of st.encounters) {
        if (e.job !== undefined && e.job !== "noodle-shift") throw Error("Unsupported location job");
        if (
          e.family !== undefined &&
          !["wolf", "wraith", "golem"].includes(e.family)
        )
          throw Error("Invalid enemy family");
        if (
          e.lootTags !== undefined &&
          (!Array.isArray(e.lootTags) ||
            e.lootTags.some(
              (x) =>
                ![
                  "weapon",
                  "head",
                  "outfit",
                  "pack",
                  "trinket",
                  "rune",
                ].includes(x),
            ))
        )
          throw Error("Invalid encounter loot tags");
      }
    if (
      j.seed !== undefined &&
      (typeof j.seed !== "string" || j.seed.length > 200)
    )
      throw Error("Invalid journey seed");
    if (j.worldPack !== undefined) {
      const w=j.worldPack;
      if(!w || w.version!==1 || typeof w.provenance!=="string" || w.provenance.length>1200 || typeof w.summary!=="string" || w.summary.length>1200 || Object.keys(w).some(k=>!["version","provenance","summary"].includes(k)))throw Error("Invalid world pack metadata or unsupported field");
    }
    for (const st of j.stages) {
      if(st.campSites!==undefined && (!Array.isArray(st.campSites)||!st.campSites.length||st.campSites.length>8||st.campSites.some(c=>!c||!["clearing","shelter"].includes(c.kind)||typeof c.water!=="boolean"||typeof c.name!=="string"||c.name.length>80)))throw Error("Invalid camp site");
      if(st.boss!==undefined && (!st.boss || st.boss.kind!=="battle" || st.boss.family!=="golem" || typeof st.boss.name!=="string" || st.boss.name.length>100 || st.boss.mechanic!=="pulse"))throw Error("Unsupported boss art or mechanic");
      if (
        st.story !== undefined &&
        (typeof st.story !== "string" || st.story.length > 600)
      )
        throw Error("Invalid story text");
      if (
        st.landmark &&
        (typeof st.landmark.name !== "string" ||
          !st.landmark.name.length ||
          st.landmark.name.length > 100 ||
          st.landmark.kind !== "landmark")
      )
        throw Error("Invalid landmark");
    }
    if (j.pools) {
      if (
        typeof j.pools !== "object" ||
        Array.isArray(j.pools) ||
        Object.keys(j.pools).some(
          (k) =>
            !/^[-a-z0-9]{1,60}$/.test(k) ||
            ["constructor", "prototype", "__proto__"].includes(k),
        )
      )
        throw Error("Invalid pool names");
      if (Object.keys(j.pools).length > 64) throw Error("Too many pools");
      for (const pool of Object.values(j.pools)) {
        if (
          !Array.isArray(pool) ||
          !pool.length ||
          pool.length > 100 ||
          new Set(pool.map((a) => a.id)).size !== pool.length
        )
          throw Error("Invalid regional pool");
        for (const a of pool)
          if (
            !/^[-a-z0-9]{1,60}$/.test(a.id) ||
            !Number.isFinite(a.weight) ||
            a.weight <= 0 ||
            a.weight > 100
          )
            throw Error("Invalid pool entry");
      }
    }
    if (new Set(j.loot.map((i) => i.key)).size !== j.loot.length)
      throw Error("Duplicate loot ids");
    if (j.version === 2)
      for (const st of j.stages) {
        if (
          typeof st.pool !== "string" ||
          !(
            ["woodland", "neon"].includes(st.pool) ||
            Object.hasOwn(j.pools || {}, st.pool)
          ) ||
          !Array.isArray(st.templates) ||
          st.templates.length < 3 ||
          st.templates.some((x) => !["lake-edge", "ridge", "grove"].includes(x))
        )
          throw Error("Invalid pool or templates");
        if (
          st.landmark &&
          (!st.landmark.name || st.landmark.kind !== "landmark")
        )
          throw Error("Invalid landmark");
      }
    return JSON.parse(JSON.stringify(j));
  }
  function random(seed, index) {
    let h = 2166136261;
    for (const c of String(seed) + ":" + index) {
      h ^= c.charCodeAt(0);
      h = Math.imul(h, 16777619);
    }
    h ^= h >>> 16;
    h = Math.imul(h, 0x45d9f3b);
    return (h >>> 0) / 4294967296;
  }
  const offsets = new WeakMap();
  function locate(j, step) {
    let meta = offsets.get(j);
    if (!meta) {
      let sum = 0;
      meta = {
        starts: j.stages.map((st) => {
          const start = sum;
          sum += st.steps;
          return start;
        }),
        total: sum,
      };
      offsets.set(j, meta);
    }
    let start = 0;
    for (let i = 0; i < j.stages.length; i++) {
      let st = j.stages[i];
      if (step < start + st.steps)
        return {
          stage: st,
          index: i,
          local: step - start,
          total: meta.total,
          complete: false,
        };
      start += st.steps;
    }
    return {
      stage: j.stages.at(-1),
      index: j.stages.length - 1,
      local: j.stages.at(-1).steps,
      total: start,
      complete: true,
    };
  }
  const encounterCache = new WeakMap();
  function encounter(j, step) {
    const index = Math.max(0, Math.floor(step));
    let rows = encounterCache.get(j);
    if (!rows) {
      rows = [];
      encounterCache.set(j, rows);
    }
    for (let cursor = rows.length; cursor <= index; cursor++) {
      const where = locate(j, cursor),
        st = where.stage;
      if(st.boss && where.local === st.steps-2) {rows.push({...st.boss,boss:true});continue;}
      if (j.version === 2 && where.local === st.steps - 1) {
        rows.push(
          st.landmark || { kind: "landmark", name: st.name, weight: 1 },
        );
        continue;
      }
      const identity = (e) => e.kind + ":" + (e.family || e.name);
      const history = rows.slice(-2).map(identity),
        fresh = st.encounters.filter((e) => !history.includes(identity(e))),
        pool = fresh.length ? fresh : st.encounters;
      let x =
          random(j.seed || j.id, cursor) *
          pool.reduce((n, e) => n + e.weight, 0),
        chosen = pool.at(-1);
      for (const e of pool) {
        x -= e.weight;
        if (x <= 0) {
          chosen = e;
          break;
        }
      }
      rows.push(chosen);
    }
    return rows[index];
  }
  function loot(j, step) {
    return j.loot[
      Math.floor(random(j.seed || j.id, step + 50001) * j.loot.length)
    ];
  }
  function warnings(j) {
    const list=[];
    for(const [i,st] of j.stages.entries())for(const key of Object.keys(st))if(!["name","biome","steps","palette","encounters","pool","templates","landmark","story","campSites","boss"].includes(key))list.push("Stage "+(i+1)+": unsupported "+key);
    for(const key of Object.keys(j))if(!["version","id","title","seed","stages","loot","catalogVersion","pools","premise","ending","worldPack"].includes(key))list.push("Unsupported pack field: "+key);
    return list;
  }
  const api = { validate, warnings, random, locate, encounter, loot, BIOMES };
  root.JourneyEngine = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
