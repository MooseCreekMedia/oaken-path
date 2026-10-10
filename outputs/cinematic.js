/* One owner; presentation and companion readers never settle rewards. */
(function(){
 const owner=typeof crypto!=='undefined'&&crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random();
 let revision=0,focus=false;
 function state(){return s.cinematic??={version:1,enabled:true,checked:'',cooldown:0,event:null,journal:[]};}
 function note(id,text){const a=state();if(!a.journal.some(e=>e.id===id)){a.journal.push({id,text,time:s.t});a.journal=a.journal.slice(-128);}}
 const originalTick=tick;
 tick=function(dt){originalTick(dt);if(s.paused||!routeReady)return;const a=state(),r=run();
  const carried=s.bag?.find(i=>i.archetype==='silver-road-staff');
  if(carried&&carried.origin!==s.routeId)note('silver-road:crossing','A silver road remembers another sky · keepsake carried across worlds');
  if(r.pending?.kind==='battle')note('encounter:'+s.routeId+':'+r.seed+':'+r.cursor,'Encounter · '+r.pending.name);

  if(a.event&&(a.event.route!==s.routeId||s.t>=a.event.until)){note(a.event.id+':resolved','Shelter episode closed · continuing the journey');a.event=null;}
  if(!a.enabled||s.routeId!=='oz-book-road'||r.pending||mode!=='journey'||r.state!=='travel'||s.t<a.cooldown)return;
  const key=s.routeId+':'+r.seed+':'+r.cursor;if(a.checked===key)return;a.checked=key;
  if(['river','meadow','goldwood'].includes(spot()?.stage.biome)&&r.cursor%7===3&&JourneyEngine.random(key+':weather',0)<.4){a.cooldown=s.t+180;a.event={id:key+':rain',route:s.routeId,until:s.t+24};note(a.event.id,'Rain on the causeway · seeking a sheltered rest');setCamp(true);s.campSite={...s.campSite,kind:'shelter'};}
 };
 // The projection is in the owning page; it has no simulation timer or reward writer.
 function projection(){const a=state();return {version:1,owner,revision:++revision,time:s.t,phase:s.phase,mode,route:s.routeId,stage:spot()?.stage.name||'Camp',activity:mode==='camp'?s.campAction:s.phase,paused:s.paused,pet:{kind:pet.kind,hat:pet.hat,color:pet.color},journal:a.journal.slice(-5),hp:s.hp,energy:s.energy??100};}
 const island=document.createElement('canvas');island.width=460;island.height=300;const q=island.getContext('2d');
 function diorama(){q.clearRect(0,0,460,300);q.imageSmoothingEnabled=false;
  function poly(points,color){q.fillStyle=color;q.beginPath();q.moveTo(...points[0]);for(const p of points.slice(1))q.lineTo(...p);q.closePath();q.fill();}
  q.fillStyle='#0b171b66';q.beginPath();q.ellipse(230,269,190,14,0,0,Math.PI*2);q.fill();
  poly([[20,166],[230,196],[440,166],[407,234],[230,279],[53,234]],'#243a40');
  poly([[20,166],[230,196],[230,279],[53,234]],'#594c47');poly([[230,196],[440,166],[407,234],[230,279]],'#354951');
  for(let i=0;i<5;i++){poly([[36+i*4,182+i*10],[230,213+i*11],[230,218+i*11],[40+i*4,187+i*10]],i%2?'#8b7457':'#6a5a49');poly([[230,213+i*11],[424-i*4,182+i*10],[420-i*4,187+i*10],[230,218+i*11]],i%2?'#587079':'#405761');}
  // The live game scene is the island's surface, not a second simulation.
  q.save();q.beginPath();q.moveTo(20,38);q.quadraticCurveTo(230,-22,440,38);q.lineTo(440,161);q.quadraticCurveTo(230,213,20,161);q.closePath();q.clip();q.drawImage(c,0,0,460,180,20,15,420,180);q.restore();
  poly([[40,207],[73,198],[92,229],[57,237]],'#172931');poly([[49,210],[69,206],[77,222],[57,227]],'#080f19');
  q.fillStyle='#c5d4c5';q.font='10px monospace';q.textAlign='center';q.fillText(spot()?.stage.name||'Oaken Path',230,294);return island.toDataURL('image/png');
 }
 let projectionImage=null;
 setInterval(()=>{if(projectionImage&&projectionImage.isConnected)projectionImage.src=diorama();},500);
 if($('chanceEvents'))$('chanceEvents').onchange=e=>{state().enabled=e.target.checked;save();};
 if($('focusEffects'))$('focusEffects').onchange=e=>{focus=e.target.checked;s.reducedMotion=focus;};
 if($('habitatOpen'))$('habitatOpen').onclick=()=>{if(window.acreWorld){window.acreWorld.toggleClose();if(typeof closePanels==='function')closePanels();return;}const dialog=document.createElement('dialog');dialog.style.cssText='background:#101f29;color:#e7ddbf;max-width:95vw;padding:4px';projectionImage=document.createElement('img');projectionImage.style.cssText='width:100%;max-width:460px;image-rendering:pixelated';projectionImage.alt='Live habitat projection of this traveler';projectionImage.src=diorama();const close=document.createElement('button');close.textContent='↙ Return';close.onclick=()=>{dialog.close();dialog.remove();projectionImage=null;};dialog.append(projectionImage,close);document.body.append(dialog);dialog.show();};
 setInterval(()=>{if($('journalSummary'))$('journalSummary').textContent=state().journal.slice(-3).map(e=>e.text).join(' · ');if($('chanceEvents'))$('chanceEvents').checked=state().enabled;},1000);
 window.acreDiorama={projection,diorama,focus:()=>focus,note};
})();
