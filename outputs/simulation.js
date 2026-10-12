function tick(dt) {
  if(globalThis.AcrePreviewOwner===false)return;
  if(s.paused||!routeReady)return;
  globalThis.AcreWorldClock?.advance(s,dt);
  if(s.worldClock)globalThis.AcreWorldClock?.holiday(s.worldClock);
  tickGameplay(dt);
  globalThis.AcreGroundMemory?.step(s,run(),mode);
}
function tickGameplay(dt) {
  if (s.paused || !routeReady) return;
  const r = run();
  if(globalThis.AcreWorldLayout) AcreWorldLayout.progress(r);
  globalThis.AcreCampLayout?.migrate(s,r.state==='packing');
  s.t += dt;
  if(globalThis.AcreLifeDay?.step(s,dt,r,mode)){autoCamp=false;return;}
  if(s.lifeDay?.enabled&&(mode==='camp'||mode==='home'))autoCamp=false;
  flash = Math.max(0, flash - dt);
  if (mode === "camp" || mode === "home") {
    if (r.pending) {
      mode = "journey";
      return;
    }
    if (r.state !== "complete") r.state = "camp";
    campTime += dt;
    const homeActive = globalThis.AcreHomeLife?.step(s,dt);
    const finished = homeActive ? false : AcreCamp.step(s,dt,campTime);
    for(const p of s.plots) if(s.campSite?.kind!=="shelter") p.growth=Math.min(100,p.growth+dt*.7);
    s.hp = Math.min(
      100,
      s.hp +
        dt *
          (2 +
            bonus().heal +
            (bonus().recovery || 0) +
            perk("recovery") * 0.5) *
          ending().recovery * (s.campKit?.tools.includes('bedroll') ? 1.2 : 1),
    );
    if (autoCamp && r.state !== "complete" && ((campTime>20 && s.energy>=85 && s.hp>=90 && finished) || (campTime>80 && s.energy>=30 && s.hp>=50))) {
      continueJourney();
    }
    return;
  }
  if (r.state === "complete") {
    mode = "camp";
    return;
  }
  AcreCamp.init(s);
  s.energy=Math.max(0,s.energy-dt*(r.pending?.kind==='battle'?.34:.25));
  if(!r.pending && r.state!=="packing" && s.energy<=20){setCamp(true);return;}
  s.timer += dt;
  r.timer = s.timer;
  if (r.state === "packing") {
    s.phase = "packing";
    const task=s.campTask;
    if(task?.phase==='finish'){
      s.timer=0;r.timer=0;task.elapsed+=dt;
      s.campAction=['rest','read','sleep','fire','pet','roast'].includes(task.action)?'rise':'turn';
      if(task.elapsed>=.8){task.phase='move';task.elapsed=0;}
      return;
    }
    if(task?.phase==='move'){
      s.timer=0;r.timer=0;task.elapsed+=dt;let budget=34*dt;
      while(task.path.length){const to=task.path[0],dx=to[0]-task.x,dy=to[1]-task.y,d=Math.hypot(dx,dy);s.campAction=dx<0?'walkLeft':'walk';if(d<=budget){task.x=to[0];task.y=to[1];task.path.shift();budget-=d;}else{task.x+=dx/d*budget;task.y+=dy/d*budget;break;}}
      if(!task.path.length){task.phase='work';task.elapsed=0;}
      return;
    }
    s.campAction='packing';
    if(task)task.elapsed=s.timer;
    if (s.timer >= 4) { r.state = "travel"; s.phase = "walk"; s.timer = 0;s.campTask=null; }
    return;
  }
  if (r.state === "reward") {
    if (s.timer >= 2) {
      r.state = "travel";
      s.timer = 0;
    }
    return;
  }
  if (!r.pending) {
    r.state = "travel";
    s.phase = "walk";
    if(globalThis.AcreWorldLayout) AcreWorldLayout.advance(r,dt);
    if (s.timer < 7) return;
    s.timer = 0;
    const where = spot();
    if (where.complete) {
      r.state = "complete";
      mode = "camp";
      autoCamp = false;
      save();
      return;
    }
    const e = JourneyEngine.encounter(encounterRoute(), r.cursor);
    r.pending = {
      ...e,
      cursor: r.cursor,
      id: journey.id + ":" + (r.seed || journey.seed) + ":" + r.cursor,
      enemy: 24 + where.index * 7,
      enemyMax: 24 + where.index * 7,
    };
    r.state = "encounter";
    s.encounterName = e.name;
    log(e.name);
    if (["battle", "pursuit"].includes(e.kind)) {
      s.phase = "battle";
      s.enemy = Math.max(1, r.pending.enemy - (s.chainCharge || 0));
      s.chainCharge = 0;
      r.pending.enemy = s.enemy;
      s.enemyMax = r.pending.enemyMax;
      save();
      return;
    }
    s.phase = e.kind;
    save();
    return;
  }
  if (!["battle", "pursuit"].includes(r.pending.kind)) {
    s.phase = r.pending.kind;
    if (s.timer < 3.5) return;
    const kind = r.pending.kind;
    if (kind === "gather") {
      addResource("wood", 2 + (bonus().conversion || 0));
      addResource("food", 2 + bonus().food + perk("foraging"));
    } else if (["shrine", "sanctuary"].includes(kind))
      s.hp = Math.min(100, s.hp + 25);
    else addResource("wood", 1);
    resolveEncounter(kind);
    return;
  }
  s.phase = "battle";
  s.enemy -= dt * (bonus().poison || 0);
  r.pending.enemy = s.enemy;
  if (s.enemy <= 0) {
    s.kills++;
    addResource("wood", 1);
    s.chainCharge = Math.min(18, (bonus().chain || 0) * 3);
    resolveEncounter(r.pending.kind);
    return;
  }
  if (s.timer >= Math.max(0.6, 1.2 - (bonus().haste || 0) * 0.08)) {
    s.timer = 0;
    const e = bonus();
    s.enemy -= attack();
    if (e.lifesteal) s.hp = Math.min(100, s.hp + e.lifesteal);
    r.pending.enemy = s.enemy;
    flash = 0.25;
    s.attackAt=s.t;
    if (s.enemy <= 0) {
      s.kills++;
      addResource("wood", 1);
      s.chainCharge = Math.min(18, (bonus().chain || 0) * 3);
      resolveEncounter(r.pending.kind);
    } else {
      r.pending.beat = (r.pending.beat || 0) + 1;
      const pulse = r.pending.boss && r.pending.beat % 3 === 0;
      if (pulse) { s.blockUntil=s.t+.5; log("Sorter pulse · traveler braces against the shockwave"); }
      s.hp -= Math.max(
        2,
        Math.round(
          (5 + spot().index + (pulse ? 3 : 0)) *
            (1 -
              Math.min(0.65, (s.rooms + bonus().ward + perk("ward")) * 0.045)),
        ),
      );
      s.hitUntil = s.t + 0.35;
      if (bonus().thorns) s.enemy -= bonus().thorns;
      if (s.hp <= 0) {
        s.hp = 30;
        r.pending = null;
        r.state = "camp";
        mode = "camp";
        autoCamp = !r.campRequested;
        r.campRequested = false;
        campTime = 0;
        selectCampSite();
        r.autoCamp = autoCamp;
        s.phase = "walk";
        s.campTask=null;
        log("Retreated: no victory reward. The encounter waits on this road.");
        save();
      }
    }
  }
}
