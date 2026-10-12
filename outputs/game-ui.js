let campPreview = null;
const worldView = globalThis.AcreWorldView?.create(c);
if(!worldView&&globalThis.AcreWorldView){const replacement=document.createElement('canvas');replacement.id='view';replacement.width=460;replacement.height=180;replacement.setAttribute('aria-label','Preserved Canvas view · WebGL2 unavailable');c.replaceWith(replacement);c=replacement;}
const publishInspection=globalThis.AcreInspectionFeed?.owner()||(()=>{});
const render = worldView ? v=>{worldView.render(v);publishInspection(v);} : AcreRenderer.create(c);
if(worldView){
  window.acreWorld=worldView;
  document.querySelector('#gameScene>nav').append($('camera'));
  $('camera').title='View: watch · click for close, glance, watch';
  $('camera').setAttribute('aria-label','Change diorama zoom');
  const inspect=document.createElement('button');inspect.textContent='◉ Inspect on this screen';inspect.title='Read-only view of this game, independent zoom';inspect.onclick=()=>window.open('/inspect.html','oaken-read-only-inspector','width=920,height=540');$('settings').append(inspect);
  const follow=document.createElement('button');follow.textContent='⌖ Follow traveler';follow.onclick=()=>{worldView.recenter();closePanels();};$('settings').append(follow);
  const dayButton=document.createElement('button');dayButton.id='lifeDayToggle';dayButton.textContent='◷ Home day · optional preview';dayButton.onclick=()=>{const on=!s.lifeDay?.enabled;if(!on&&s.lifeDay?.outing){s.lifeDay.outing.returning=true;dayButton.textContent='Returning home first';return;}AcreLifeDay.toggle(s,on);if(on&&!run().pending)setCamp(false);save();dayButton.textContent=on?'◷ Home day ON · 12 minutes':'◷ Home day · optional preview';};$('settings').append(dayButton);
  const quiet=document.createElement('button');quiet.textContent='◌ Quiet view';quiet.onclick=()=>{document.querySelector('#gameScene').classList.toggle('quietView');closePanels();};$('settings').append(quiet);
}
if(globalThis.AcreWorldClock){const summary=document.createElement('p');summary.id='calendarSummary';$('settings').append(summary);const holiday=document.createElement('label'),check=document.createElement('input');check.type='checkbox';check.checked=s.worldClock.holidays;check.onchange=()=>{s.worldClock.holidays=check.checked;save();};holiday.append(check,document.createTextNode(' Real-date holiday hooks'));$('settings').append(holiday);const zone=document.createElement('input');zone.value=s.worldClock.timezone;zone.setAttribute('aria-label','Holiday IANA timezone');zone.onchange=()=>{if(AcreWorldClock.validZone(zone.value)){s.worldClock.timezone=zone.value;save();}else zone.value=s.worldClock.timezone;};$('settings').append(zone);$('time').title='Calendar: standard 2h/day, slow 12h/day, preview 12min/day';}
function draw() {
  if(globalThis.AcreWorldClock&&s.worldClock){const d=AcreWorldClock.weather(s.worldClock,run().seed);const el=$('calendarSummary');if(el)el.textContent=`Year ${d.year} · day ${d.day}/365 · ${d.hour.toFixed(1)}h · ${d.season} · ${d.type} · ${s.worldClock.speed}. Legacy Home Day has its independent preview clock.`;}
  render({
    s: typeof campPreview !== "undefined" && campPreview && performance.now()<campPreview.until ? {...s,campAction:campPreview.action,campTask:null} : s,
    stage: spot()?.stage,
    seed: run().seed || journey?.seed,
    run: run(),
    route: journey,
    encounter: run().pending,
    mode,
    time: s.t,
    worldTime: worldTime(),
    pet: campPreview && performance.now()<campPreview.until && campPreview.hat ? {...pet,hat:campPreview.hat} : pet,
    item: relic(),
    camera,
    flash,
    gear: Object.fromEntries(
      Object.entries(s.gear || {}).map(([slot, id]) => [
        slot,
        AcreInventory.view(s.bag.find((i) => i.id === id)),
      ]),
    ),
    reward:
      lastReward && s.t < rewardUntil
        ? {
            item: lastReward.visualItem,
            color:
              lastReward.rarity === null
                ? "#d8dfc9"
                : colors[lastReward.rarity],
            text:
              "+" +
              lastReward.xp +
              " XP · " +
              (lastReward.item || "Road remembered"),
          }
        : null,
  });
  const text =
    (isDemo ? "Demo · " : "") +
    (loaded.invalid
      ? "Recovery required"
      : !routeReady
        ? "Loading journeys"
        : s.paused
          ? "Paused"
          : run().state === "complete"
            ? "Complete · ➜ Next expedition"
            : mode === "camp"
              ? (autoCamp ? "Recovering · departs automatically" : "Staying · ➜ Leave camp")
              : s.phase === "battle"
                ? (run().campRequested ? "Auto battle · camp next" : "Auto battle")
                : s.phase !== "walk"
                  ? s.encounterName || s.phase
                  : "Walking") +
    " · HP " +
    Math.round(s.hp) +
    "";
  if ($("activity")) {
    const activity = globalThis.AcreLifeDay?.presentation(s) || (mode === "camp" || s.phase === "packing") ? AcreCamp.presentation(s) : {label:run().state === "reward"?"Collect loot":s.phase === "battle"?"Encounter":s.phase === "walk"?"Travel":s.encounterName||"Explore",reason:"The expedition continues automatically",progress:0};
    const label = s.paused?"Paused":run().state === "complete"?"Route complete":activity.label;
    $("activity").textContent=label;
    $("activity").title=label+" · "+activity.reason+" · opens current activity and statistics";
    $("activity").setAttribute("aria-label",$("activity").title);
    $("activity").style.setProperty("--progress",Math.round(activity.progress*100)+"%");
    if($("currentActivity"))$("currentActivity").textContent=label+" · "+activity.reason+". Menus stay live; only Pause stops the traveler.";
  }
  const completed = run().state === "complete";
  $("journey").title = completed ? "Next expedition" : mode === "camp" ? "Pack camp and depart" : "Continue automatically";
  $("journey").setAttribute("aria-label", $("journey").title);
  $("journey").textContent = completed ? "➜ Next" : mode === "camp" ? "➜ Leave" : "➜";
  $("camp").title = completed ? "Choose next expedition" : mode === "camp" ? "Leave camp" : run().pending ? "Camp after this encounter" : "Stay at camp";
  $("camp").setAttribute("aria-label", $("camp").title);
  $("repeatExpedition").hidden = !completed;
  if ($("status").textContent !== text) $("status").textContent = text;
}
let inventorySignature = "",
  logSignature = "";
function ui() {
  document.body.classList.toggle("calmer",!!s.reducedMotion);
  if($("dangerCue")){const danger=$("dangerCue");danger.hidden=s.hp>25&&!s.paused&&!loaded.invalid;danger.textContent=loaded.invalid?"Save recovery required":s.paused?"Paused · open instruments":"Low health · "+Math.round(s.hp)+" HP";}
  if($("travelerHUD")){
    const level=s.progression?.level||1,rank=["Trailhand","Wayfinder","Hearthkeeper","Farwalker","Starfarer"][Math.min(4,Math.floor((level-1)/10))];
    $("hudName").textContent=s.travelerName||"Wayfarer";$("hudRank").textContent=rank;$("hudLevel").textContent="Lv "+level;
    $("hudCoins").textContent="◈ "+((s.coins||0)>99999?Math.floor(s.coins/1000)+"k":(s.coins||0));
    $("hudHP").textContent="♥ "+Math.round(s.hp);$("hudEnergy").textContent="ϟ "+Math.round(s.energy??100);
    $("hpFill").style.width=s.hp+"%";$("energyFill").style.width=(s.energy??100)+"%";
    $("travelerHUD").setAttribute("aria-label","Traveler statistics · level "+level+" · HP "+Math.round(s.hp)+" · energy "+Math.round(s.energy??100));
  }

  $("stats").textContent =
    "Coins " + (s.coins || 0) + " · " +
    "Level " +
    s.progression.level +
    " · Auto damage " +
    attack() +
    " · " +
    s.kills +
    " encounters won · " +
    (s.rooms + 1) +
    " cottage rooms";
  const signature = [
    s.equipped,
    s.rune,
    s.next,
    s.bag.length,
    s.coins || 0,
    s.materials.scrap,
    JSON.stringify(s.gear || {}),
  ].join(":");
  if (signature !== inventorySignature) {
    inventorySignature = signature;
    $("bag").replaceChildren();
    for (const raw of [...s.bag].sort((a, b) => b.r - a.r || b.star - a.star)) {
      const i = AcreInventory.view(raw);
      if (
        $("slotFilter").value &&
        $("slotFilter").value !== "all" &&
        (i.slot || "weapon") !== $("slotFilter").value
      )
        continue;
      let d = document.createElement("div");
      d.className = "item";
      d.style.setProperty("--c", colors[i.r]);
      let b = document.createElement("button");
      b.textContent =
        Object.values(s.gear || {}).includes(i.id) || i.id === s.equipped
          ? "Equipped"
          : i.id === s.rune
            ? "Slotted"
            : i.kind === "rune"
              ? "Slot rune"
              : "Equip";
      b.disabled = i.id === s.equipped || i.id === s.rune;
      b.onclick = () => {
        s.gear ??= {};
        const slot = i.slot || (i.kind === "rune" ? "rune" : "weapon");
        s.gear[slot] = i.id;
        if (slot === "rune") s.rune = i.id;
        else if (slot === "weapon") s.equipped = i.id;
        save();
        ui();
      };
      let lock = document.createElement("button");
      lock.textContent = raw.favorite ? "★" : "☆";
      lock.title = "Favorite / protect from forging / display at camp";
      lock.onclick = () => {
        raw.favorite = !raw.favorite;
        inventorySignature = "";
        save();
        ui();
      };
      const icon = document.createElement("canvas");
      icon.width = icon.height = 40;
      icon.style.cssText =
        "width:40px;height:40px;float:left;margin-right:8px;image-rendering:pixelated";
      if (AcreRenderer.icon) AcreRenderer.icon(icon.getContext("2d"), i);
      d.append(icon, lock);
      const sockets=i.slot==='weapon'?['ember','frost']:i.slot==='pack'?['larder']:[];
      for (const kind of sockets) {
        const socket=document.createElement("button");socket.textContent="◇ " + kind;
        socket.title="Attach: 5 coins + 2 scrap · oldest item's attachments survive forging";
        socket.disabled=(raw.attachments||[]).includes(kind)||(raw.attachments||[]).length>=2||(s.coins||0)<5||(s.materials.scrap||0)<2;
        socket.onclick=()=>{if(AcreInventory.attach(s,raw.id,kind)){inventorySignature="";save();ui();}};d.append(socket);
      }
      if (typeof AcreCamp !== "undefined" && !AcreInventory.protectedItem(s, raw)) {
        for (const salvage of [false,true]) {
          const trade=document.createElement("button");trade.textContent=salvage?"♻ Salvage":"¤ Sell";
          trade.title=salvage?"Dismantle for scrap":"Sell for earned coins";
          trade.onclick=()=>{if(AcreCamp.trade(s,raw.id,salvage)){inventorySignature="";save();ui();}};d.append(trade);
        }
      }
      d.append(
        b,
        document.createTextNode(itemName(i) + " " + "★".repeat(i.star)),
      );
      let sub = document.createElement("small");
      sub.style.display = "block";
      const slot = i.slot || (i.kind === "rune" ? "rune" : "weapon");
      const current = AcreInventory.view(
        s.bag.find(
          (x) =>
            x.id ===
            (s.gear?.[slot] ||
              (slot === "weapon"
                ? s.equipped
                : slot === "rune"
                  ? s.rune
                  : null)),
        ),
      );
      const effectHints = {
        damage: "direct hits",
        guard: "reduce incoming damage",
        healing: "camp healing",
        poison: "damage over time",
        chain: "next-fight opening hit",
        lifesteal: "heal on attack",
        thorns: "return incoming hits",
        haste: "faster attacks",
        recovery: "recover at camp",
        conversion: "gather more wood",
        yield: "workbench food yield",
        scavenger: "gather more food",
      };
      sub.textContent =
        rarity[i.r] +
        " · " +
        slot +
        " · power " +
        power(i).toFixed(1) +
        " (Δ " +
        (power(i) - (current ? power(current) : 0)).toFixed(1) +
        ") · " +
        (effectHints[i.perk] || i.perk || "keepsake") +
        " · " +
        (i.affixes || []).concat(i.attachments || []).join(" + ");
      d.append(sub);
      $("bag").append(d);
    }
  }
  const logKey = logs.join("\n");
  if (logKey !== logSignature) {
    logSignature = logKey;
    $("log").replaceChildren(
      ...logs.map((t) => {
        let d = document.createElement("div");
        d.textContent = t;
        return d;
      }),
    );
  }
  $("build").disabled = s.wood < 8 || s.rooms >= 6;
  $("build").textContent = "⚒";
  $("build").title =
    s.rooms >= 6 ? "Cottage complete" : "Build cottage room · 8 wood";
  $("pause").textContent = s.paused ? "▶" : "Ⅱ";
  if (s.progression.points) $("perks").dataset.points = s.progression.points;
  else delete $("perks").dataset.points;
}
$("merge").onclick = () => {
  const groups = AcreInventory.mergeCandidates(s);
  if (!groups.length) return log("Need three matching unlocked spare items.");
  closePanels();
  const d = document.createElement("dialog"),
    title = document.createElement("h2"),
    list = document.createElement("select"),
    preview = document.createElement("p"),
    confirm = document.createElement("button"),
    cancel = document.createElement("button");
  title.textContent = "Forge preview";
  list.setAttribute("aria-label", "Choose matching triple");
  groups.forEach((group, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent =
      itemName(group[0]) +
      " · " +
      "★".repeat(group[0].star) +
      " · " +
      (group[0].origin || "legacy");
    list.append(option);
  });
  list.value = "0";
  let index = 0;
  const show = () => {
    index = Number(list.value) || 0;
    const group = groups[index];
    preview.textContent =
      itemName(group[0]) +
      " → " +
      "★".repeat(group[0].star + 1) +
      " · keeps oldest item’s affixes: " +
      (group.slice().sort((a, b) => a.id - b.id)[0].affixes || []).concat(group.slice().sort((a,b)=>a.id-b.id)[0].attachments || []).join(", ") + ". Oldest item's appearance and attachments survive; the other two are consumed.";
  };
  list.onchange = show;
  show();
  confirm.textContent = "Merge";
  cancel.textContent = "Cancel";
  confirm.onclick = () => {
    if (
      !AcreInventory.merge(
        s,
        groups[index].map((i) => i.id),
      )
    )
      log("Items changed; choose the triple again.");
    inventorySignature = "";
    save();
    ui();
    d.close();
  };
  cancel.onclick = () => d.close();
  d.onclose = () => d.remove();
  d.append(title, list, preview, confirm, cancel);
  document.body.append(d);
  openLivePanel(d);
};
$("build").onclick = () => {
  if (s.wood >= 8 && s.rooms < 6) {
    s.wood -= 8;
    s.rooms++;
    setCamp(false);
    log("A new room strengthens every expedition.");
    save();
    ui();
  }
};
$("time").onclick = () => {
  if(globalThis.AcreWorldClock){const speeds=['standard','slow','preview'],i=speeds.indexOf(s.worldClock.speed);AcreWorldClock.setSpeed(s,speeds[(i+1)%3]);$('time').title='Calendar '+s.worldClock.speed;$('time').textContent='◷ '+s.worldClock.speed;save();return;}
  syncClock();s.clockSpeed=s.clockSpeed===60?20:60;save();
};
function openLivePanel(id) { closePanels(); document.body.classList.add("panel-open"); const panel=typeof id==="string"?$(id):id; panel.show(); panel.addEventListener?.("close",()=>{if(!document.querySelector("dialog[open]"))document.body.classList.remove("panel-open");},{once:true}); }
function closePanels() {
  if (document.fullscreenElement) document.exitFullscreen();
  for (const d of document.querySelectorAll("dialog[open]")) d.close();
  document.body.classList.remove("gear-open");
  document.querySelector("aside details").open = false;
  $("gear").setAttribute("aria-expanded", "false");
  document.body.classList.remove("panel-open");
}
$("menu").onclick = () => {
  closePanels();
  $("salvage").value = s.autoSalvage;
  $("reducedMotion").checked=!!s.reducedMotion;
  $("packSummary").textContent =
    s.bag.length +
    "/150 pack · " +
    s.overflow.length +
    "/30 overflow · " +
    s.materials.scrap +
    " scrap. Overflow beyond 30 is converted to scrap.";
  if (typeof AcreCamp !== "undefined") {
    const kit=AcreCamp.init(s);
    $("campKitSummary").textContent="Tools: "+(kit.tools.join(", ")||"none yet · find discoveries on the road")+" · Fishing "+Math.floor(kit.skills.fishing/50)+" ("+kit.skills.fishing+" XP) · Cooking "+Math.floor(kit.skills.cooking/50)+" ("+kit.skills.cooking+" XP) · Gardening "+kit.skills.gardening+" XP · Quilt "+(kit.quilt?"stitched":"unlearned")+" · Fish "+kit.fish+" · Meals "+kit.meals+" · Coins "+(s.coins||0);
  }
  $("runtimeMetrics").textContent =
    (loaded.recovered ? "Recovered last good save. " : "") +
    "Update + render p95 " +
    window.acreMetrics().p95.toFixed(2) +
    " ms · " +
    window.acreMetrics().frames +
    " sampled frames · 30 fps cap · JS heap " +
    (window.acreMetrics().heapMB ?? "unavailable") +
    " MB";
  openLivePanel("settings");
};
$("closeMenu").onclick = () => $("settings").close();
$("salvage").onchange = (e) => {
  s.autoSalvage = Number(e.target.value);
  save();
};
$("claimOverflow").onclick = () => {
  while (s.bag.length < 150 && s.overflow.length)
    s.bag.push(s.overflow.shift());
  inventorySignature = "";
  save();
  ui();
  $("packSummary").textContent =
    s.bag.length + "/150 pack · " + s.overflow.length + "/30 overflow";
};
$("perks").onclick = () => {
  closePanels();
  growthUI();
  openLivePanel("growth");
};
$("closeGrowth").onclick = () => $("growth").close();
$("respec").onclick = () => {
  AcreProgression.reset(s.progression);
  save();
  growthUI();
  ui();
};
$("portals").onclick = () => {
  closePanels();
  atlas();
  openLivePanel("dreams");
};
$("restoreSave").onclick = () => $("restoreFile").click();
$("restoreFile").onchange = async (e) => {
  try {
    const f = e.target.files[0];
    e.target.value = "";
    if (!AcreInventory.ready())
      throw Error("Wait for the item catalog to load");
    if (!f || f.size > 2000000) throw Error("Save exceeds 2 MB");
    const restored = AcrePersistence.migrate(JSON.parse(await f.text()));
    AcrePersistence.save(gameStorage, restored);
    // Suppress pagehide/interval writes from the outgoing, superseded state.
    routeReady=false;
    location.reload();
  } catch (e) {
    $("atlasNote").textContent = "Restore rejected: " + e.message;
  }
};
$("closeDreams").onclick = () => $("dreams").close();
for (const [id, key] of [
  ["skinColor", "skin"],
  ["hairColor", "hair"],
])
  $(id).onchange = (e) => {
    s.appearance[key] = e.target.value;
    save();
  };
$("petKind").onchange = () => companion();
$("petHat").onchange = () => companion();
$("petColor").onchange = () => companion();
$("recallPet").onclick = () => companion(true);
$("importJourney").onclick = () => $("journeyFile").click();
$("journeyFile").onchange = async (e) => {
  try {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f || f.size > 200000) throw Error("Choose a JSON file under 200 KB.");
    const j = AcreInventory.validateJourney(
      JourneyEngine.validate((data => data.dnaVersion ? AcreJourneyDNA.compile(data) : data)(JSON.parse(await f.text()))),
    );
    if (catalog.length >= 19)
      throw Error(
        "Import limit: 16 custom journeys. Export before replacing a route.",
      );
    if (catalog.some((a) => a.id === j.id))
      throw Error("Choose a unique journey id.");
    const warnings=JourneyEngine.warnings(j);
    if(warnings.length)throw Error("Authoring needs attention: "+warnings.slice(0,5).join("; "));
    catalog.push(j);
    s.importedJourneys = catalog.filter(j => !["fellowship-echo","neon-tidelands","oz-book-road"].includes(j.id));
    gameStorage.setItem("acre-journeys", JSON.stringify(s.importedJourneys));
    save();
    atlas();
    $("atlasNote").textContent = "Journey imported. Select its name to enter.";
  } catch (e) {
    $("atlasNote").textContent = e.message;
  }
};
$("exportJourney").onclick = () => {
  if (!journey) return;
  let a = document.createElement("a"),
    u = URL.createObjectURL(
      new Blob([JSON.stringify(journey, null, 2)], {
        type: "application/json",
      }),
    );
  a.href = u;
  a.download = journey.id + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
};
for (const [id, choice] of [
  ["keepRelic", "keep"],
  ["releaseRelic", "release"],
])
  $(id).onclick = () => {
    s.echoChoice = choice;
    run().choice = choice;
    save();
    atlas();
    $("atlasNote").textContent =
      choice === "keep"
        ? "This route: +" +
          ENDING.keep.damage +
          " damage; recovery ×" +
          ENDING.keep.recovery +
          "."
        : "This route: recovery ×" + ENDING.release.recovery + ".";
  };
$("slotFilter").onchange = () => {
  inventorySignature = "";
  ui();
};
$("gear").onclick = () => {
  const was = document.body.classList.contains("gear-open");
  closePanels();
  const opened = !was;
  document.body.classList.toggle("gear-open", opened);
  $("gear").setAttribute("aria-expanded", String(opened));
  document.querySelector("aside details").open = true;
};
$("center").onclick = () => fetch("/recenter", { method: "POST" });
$("plant").onclick = () => {
  if (s.food > 0 && s.plots.length < 6) {
    s.food--;
    s.plots.push({ growth: 0 });
    if (!run().pending) setCamp(false);
    save();
  }
};
$("cook").onclick = () => {
  if (s.food > 0) {
    s.food--;
    s.hp = Math.min(100, s.hp + 25);
    if (!run().pending) setCamp(false);
    save();
  }
};
$("camera").onclick = () => {
  if(worldView){closePanels();const mode=worldView.toggleClose(),view=mode==='inspect'?'close':mode;$('camera').title='View: '+view+' · click to change zoom';$('camera').setAttribute('aria-label','Diorama view: '+view+' · change zoom');return;}
  camera = camera === "shoulder" ? "first" : "shoulder";
  $("camera").title = "View: " + camera + " · click to switch";
  save();
};
$("camp").onclick = () => {
  if (mode === "camp") continueJourney();
  else setCamp(false);
};
$("home").onclick = () => setCamp(false);
$("journey").onclick = continueJourney;
$("pause").onclick = () => {
  syncClock();
  s.paused = !s.paused;
  s.clockStamp = Date.now();
  save();
  ui();
};
$("export").onclick = () => {
  s.importedJourneys = catalog.filter(j => !["fellowship-echo","neon-tidelands","oz-book-road"].includes(j.id));
  save();
  let a = document.createElement("a"),
    u = URL.createObjectURL(
      new Blob(
        [
          loaded.invalid
            ? gameStorage.getItem(KEY)
            : JSON.stringify(s, null, 2),
        ],
        { type: "application/json" },
      ),
    );
  a.href = u;
  a.download = "oaken-path-save.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
};
let last = performance.now(),
  acc = 0,
  renderAt = 0,
  sim = 0,
  updateCost = 0;
const metrics = [];
function frame(t) {
  let dt = Math.min(0.25, (t - last) / 1000);
  last = t;
  if (!document.hidden) {
    sim += dt;
    const updateStart = performance.now();
    while (sim >= 0.1) {
      tick(0.1);
      sim -= 0.1;
    }
    updateCost += performance.now() - updateStart;
    const renderInterval=1000 / (window.acreDiorama?.focus()?15:30);
    if (t - renderAt >= renderInterval-1) {
      const start = performance.now();
      draw();
      metrics.push(performance.now() - start + updateCost);
      updateCost = 0;
      if (metrics.length > 1800) metrics.shift();
      renderAt = t;
    }
    acc += dt;
    if (acc > 1) {
      acc = 0;
      ui();
    }
  }
  requestAnimationFrame(frame);
}
window.acreMetrics = () => ({
  frames: metrics.length,
  p95:
    metrics.slice().sort((a, b) => a - b)[Math.floor(metrics.length * 0.95)] ||
    0,
  saveVersion: s.v,
  route: run().state,
  heapMB: performance.memory
    ? Math.round(performance.memory.usedJSHeapSize / 1048576)
    : null,
});
ui();
draw();
requestAnimationFrame(frame);
setInterval(save, 5000);
addEventListener("pagehide", save);

function pixelScale() {
  if (document.fullscreenElement) {
    const scale = Math.max(
      1,
      Math.floor(Math.min(innerWidth / 460, (innerHeight - 60) / 180)),
    );
    c.style.width = 460 * scale + "px";
    c.style.height = 180 * scale + "px";
  } else {
    c.style.width = "";
    c.style.height = "";
  }
}
$("expand").onclick = () => {
  closePanels();
  c.closest("section")
    .requestFullscreen()
    .catch(() => log("Expanded view unavailable."));
};
$("exitFull").onclick = () => document.exitFullscreen();
addEventListener("fullscreenchange", pixelScale);
addEventListener("resize", pixelScale);

$("repeatExpedition").onclick = repeatExpedition;

{
  const debugEnabled=typeof location !== "undefined" && String(location.search||"").includes("debug=1");
  const panel=document.createElement("details"),heading=document.createElement("summary");heading.textContent="Developer previews · no rewards";panel.append(heading);panel.hidden=!debugEnabled;
  const toggle=document.createElement("button");toggle.textContent="⚙ Developer previews";toggle.onclick=()=>{panel.hidden=!panel.hidden;};$("settings").append(toggle);
  for(const action of ["rest","cook","fish","maintain","sleep","pet","roast","tend","weave","unpack"]){const b=document.createElement("button");b.textContent="Camp: "+action;b.onclick=()=>{campPreview={action,until:performance.now()+12000};};panel.append(b);}
  for(const action of ["walk","peek","eat","sleep","cook","hang","climb","jump"]){const b=document.createElement("button");b.textContent="Desktop: "+action;b.onclick=async()=>{await fetch('/companion',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...pet,kills:s.kills,preview:action})});};panel.append(b);}
  for(const hat of ["leaf","crown"]){const b=document.createElement("button");b.textContent="Preview accessory: "+hat;b.onclick=()=>{campPreview={action:s.campAction||"rest",hat,until:performance.now()+12000};};panel.append(b);}
  const clean=document.createElement("button");clean.textContent="Clean generated mess";clean.onclick=()=>fetch('/companion',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...pet,kills:s.kills,clean:true})});panel.append(clean);
  const recall=document.createElement("button");recall.textContent="Recall companion";recall.onclick=()=>companion(true);panel.append(recall);
  $("settings").append(panel);
}

$("activity").onclick=()=>$("travelerHUD").onclick();
$("travelerHUD").onclick=()=>{closePanels();const k=AcreCamp.init(s);$("statsBody").textContent=(s.travelerName||"Wayfarer")+" · Level "+s.progression.level+" · "+$("hudRank").textContent+". HP "+Math.round(s.hp)+"/100. Energy "+Math.round(s.energy)+"/100. Coins "+s.coins+". XP "+s.progression.xp+". Fishing "+k.skills.fishing+", cooking "+k.skills.cooking+", gardening "+k.skills.gardening+" XP. Field quilt: "+(k.quilt?"crafted":"learn after 20 cooking XP; bedroll, 3 wood, 2 scrap")+". Preparation: "+s.preparation.charges+" encounters. "+$("status").textContent;openLivePanel("statsDetails");};
$("closeStats").onclick=()=>$("statsDetails").close();
$("reducedMotion").checked=!!s.reducedMotion;$("reducedMotion").onchange=e=>{s.reducedMotion=e.target.checked;save();};

// View-only instruments never pause or alter the simulation.
const instruments=$('instrumentToggle');
function showInstruments(open){document.body.classList.toggle('instruments-open',open);instruments.setAttribute('aria-expanded',String(open));instruments.setAttribute('aria-label',open?'Fold instruments':'Unfold instruments');}
instruments.onclick=()=>showInstruments(!document.body.classList.contains('instruments-open'));
$('dangerCue').onclick=()=>$('travelerHUD').click();
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='Escape'){closePanels();showInstruments(false);}else if(e.key.toLowerCase()==='i'){showInstruments(!document.body.classList.contains('instruments-open'));}else if(e.key.toLowerCase()==='b'){$('gear').click();}else if(e.key.toLowerCase()==='j'){$('portals').click();}else if(e.key.toLowerCase()==='h'){$('travelerHUD').click();}});

// Field instruments are view/access controls, never a second task/reward loop.
for(const [button,target] of Object.entries({quickPack:'gear',quickRoad:'portals',quickCamp:'camp',quickView:'camera',quickCenter:'center',buildBadge:'gear',intentBadge:'travelerHUD'}))$(button).onclick=()=>$(target).click();
function fieldInstruments(){
 const camping=mode==='camp'||mode==='home'||run().state==='packing',p=camping?AcreCamp.presentation(s):null;
 const outing=s.lifeDay?.outing,stage=journey?.stages?.[run().stage]||{};
 $('intentLabel').textContent=outing?(outing.returning?'Walking home':'Exploring nearby'):p?.label||($('activity').textContent||'Following the road');
 const reason=outing?'Return to this same home':p?.reason||('Waypoint '+((run().cursor||0)+1)+' · '+(stage.name||journey?.title||'Expedition'));
 $('intentReason').textContent=reason;
 $('intentBadge').style.setProperty('--work',Math.round((p?.progress||0)*100)+'%');
 const item=relic(),g=$('buildIcon').getContext('2d');if(g?.clearRect){g.clearRect(0,0,64,64);if(item)AcreRenderer.icon(g,item);}
 $('buildBadge').title=(item?.name||'Equipped relic')+' · open pack';
 $('fieldHealth').style.width=Math.max(0,Math.min(100,s.hp))+'%';$('fieldEnergy').style.width=Math.max(0,Math.min(100,s.energy))+'%';$('fieldVitals').setAttribute('aria-label','Health '+Math.round(s.hp)+' of 100; energy '+Math.round(s.energy)+' of 100');
 $('intentBadge').title=reason+' · energy '+Math.round(s.energy)+'/100 · health '+Math.round(s.hp)+'/100';
}
setInterval(fieldInstruments,1000);fieldInstruments();

// Original single-stroke instrument glyphs; IDs, names and existing handlers stay intact.
for(const [id,path]of Object.entries({quickPack:'M5 8V5h10v3M4 8h12v11H4ZM8 11h4v4H8Z',quickRoad:'M3 16l4-7 4 4 6-9M12 4h5v5',quickCamp:'M2 18L10 3l8 15ZM7 18l3-6 3 6',quickView:'M2 11q8-11 16 0-8 11-16 0ZM10 8a3 3 0 1 0 0 6 3 3 0 1 0 0-6',quickCenter:'M10 2v5m0 6v5M2 10h5m6 0h5M6 6h8v8H6Z'}))$(id).innerHTML='<svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><path d="'+path+'"/></svg>';

$("visitHomePond").onclick=()=>{if((mode==='camp'||mode==='home')&&AcreCamp.visitPond(s)){closePanels();save();}else $("campKitSummary").textContent='Return to camp before visiting the pond.';};

// P1.5 projected mechanical instruments: view-only DOM anchors, existing command owners.
(function(){
 const scene=document.getElementById('gameScene'),ns='http://www.w3.org/2000/svg';if(!scene||typeof document.createElementNS!=='function')return;
 const links=document.createElementNS(ns,'svg');links.id='instrumentLinks';links.setAttribute('aria-hidden','true');scene.append(links);
 const pairs=[['quickPack','pack'],['quickRoad','journey'],['quickCamp','home'],['quickCenter','center'],['instrumentToggle','instruments']];
 const cameraGoals=document.createElement('div');cameraGoals.id='cameraGoals';cameraGoals.innerHTML='<button id="cameraWorld" title="World context" aria-label="World context camera">◎</button><button id="cameraTraveler" title="Traveler detail" aria-label="Traveler detail camera">♙</button><button id="cameraGlance" title="Glance" aria-label="Glance camera">◌</button><button id="cameraPause" title="Pause or resume" aria-label="Pause or resume">Ⅱ</button>';scene.append(cameraGoals);
 document.getElementById('cameraWorld').onclick=()=>globalThis.acreWorld?.setCameraGoal('world');document.getElementById('cameraTraveler').onclick=()=>globalThis.acreWorld?.setCameraGoal('traveler');document.getElementById('cameraGlance').onclick=()=>{globalThis.acreWorld?.setCameraGoal('world');globalThis.acreWorld?.toggleClose();globalThis.acreWorld?.toggleClose();};document.getElementById('cameraPause').onclick=()=>document.getElementById('pause').click();
 let anchorState=null;
 addEventListener('acre-instrument-anchors',e=>{anchorState=e.detail;const {anchors,visible}=anchorState;scene.classList.toggle('anchoredInstruments',visible);links.style.display=visible?'block':'none';if(!visible)return;
  const w=scene.clientWidth,h=scene.clientHeight,occupied=[],paths=[];
  for(const [id,key]of pairs){const el=document.getElementById(id),a=anchors[key];if(!el||!a)continue;let x=Math.max(18,Math.min(w-18,a.x)),y=Math.max(18,Math.min(h-18,a.y));
   for(let k=0;k<12&&occupied.some(p=>Math.hypot(p.x-x,p.y-y)<34);k++){x=Math.max(18,Math.min(w-18,x+(k%2?36:-36)));y=Math.max(18,Math.min(h-18,y-17));}
   occupied.push({x,y});el.style.setProperty('--anchor-x',x+'px');el.style.setProperty('--anchor-y',y+'px');el.dataset.anchor=key;
   paths.push('<path d="M '+a.x+' '+a.y+' L '+x+' '+(y+8)+' L '+x+' '+y+'"/><circle cx="'+a.x+'" cy="'+a.y+'" r="3"/>');
  }
  links.setAttribute('viewBox','0 0 '+w+' '+h);links.innerHTML=paths.join('');const vital=document.getElementById('fieldVitals'),core=anchors.instruments;if(vital){vital.style.left=Math.max(8,Math.min(w-76,core.x-40))+'px';vital.style.top=Math.max(8,Math.min(h-44,core.y-38))+'px';vital.style.bottom='auto';}
 });
})();

// The preview retains its own save; home traversal uses the existing owner tick.
if(globalThis.AcreHomeLife&&worldView){
 const b=document.createElement('button');b.id='homeLife';b.textContent='⌂ Live in the house';b.onclick=()=>{if(!['camp','home'].includes(mode))setCamp(false);if(AcreHomeLife.begin(s)){autoCamp=false;save();closePanels();worldView.setCameraGoal('traveler');}};$('settings').append(b);
 const repair=document.createElement('button');repair.id='repairFeeder';repair.textContent='⚒ Repair pond feeder · 3 wood + 2 scrap';repair.onclick=()=>{if(AcreHomeLife.repair(s)){save();repair.textContent='✓ Feeder repaired';}else repair.textContent=s.homeRepairV1?'✓ Already repaired':'Need 3 wood + 2 scrap';};$('settings').append(repair);
 if(new URLSearchParams(location.search).has('living-preview')){const label=document.createElement('div');label.id='previewLabel';label.textContent='LIVING SHELL · SEPARATE PREVIEW SAVE';$('gameScene').append(label);document.title='Oaken Path — Living Preview';}
}
