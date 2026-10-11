/* Deterministic station tasks. Input/output commits once, at work completion. */
(function(root){
 const tools=['flint','bedroll','rod','pot','lamp'];
 const archetypes={flint:'camp-flint',bedroll:'bedroll-harness',rod:'fishing-kit',pot:'cookpot-carrier',lamp:'starglass-staff'};
 const fallback={entrance:[92,156],rest:[151,157],fire:[199,157],roast:[199,157],cook:[211,153],sleep:[60,153],maintain:[291,153],weave:[291,153],tend:[372,155],fish:[352,124],pet:[170,158],read:[151,157]};
 const point=a=>(root.AcreCampLayout?.point(a)||fallback[a]||fallback.rest).slice();
 function init(s){
  s.campKit??={tools:s.kills>=20?['flint']:[],skills:{fishing:0,cooking:0},fish:0,meals:0};
  s.campKit.skills.gardening??=0;s.campKit.quilt??=false;s.coins??=0;s.energy??=100;s.preparation??={charges:0,item:0};s.reducedMotion??=false;
  for(const i of [...s.bag,...s.overflow||[]])for(const t of tools)if(i.archetype===archetypes[t]&&!s.campKit.tools.includes(t))s.campKit.tools.push(t);
  return s.campKit;
 }
 function discover(s,origin){const k=init(s),t=tools.find(t=>!k.tools.includes(t));if(!t)return null;k.tools.push(t);const i={id:s.next++,archetype:archetypes[t],r:0,star:1,origin,affixes:[],favorite:true};root.AcreInventory.add(s,i);return t;}
 function choose(s,seconds){const k=init(s),has=t=>k.tools.includes(t);const planned=root.AcreLifeDay?.choose(s);if(planned)return planned;
  if(s.hp<85||s.energy<85)return has('bedroll')?'sleep':'rest';
  if(has('pot')&&has('flint')&&(k.fish>0||s.food>1)&&k.meals<5)return 'cook';
  if(has('rod')&&(s.campSite?.water||s.homePondV1?.visited)&&(s.food<995||s.homePondV1?.visited)&&k.fish<5)return 'fish';
  if(s.campSite?.kind!=='shelter'&&(s.plots||[]).some(p=>p.growth>=100)&&s.food<=996)return 'tend';
  if(has('bedroll')&&k.skills.cooking>=20&&!k.quilt&&s.wood>=3&&s.materials.scrap>=2)return 'weave';
  if(!s.preparation.charges&&s.materials.scrap>0&&s.bag.some(i=>i.id===s.equipped))return 'maintain';
  if(has('flint')&&!has('pot')&&s.food>2&&s.energy<98)return 'roast';
  const calm=has('flint')?['fire','read','pet','rest']:['read','pet','rest'];return calm[(calm.indexOf(s.campTask?.action)+1)%calm.length];
 }
 function act(s,action){const k=init(s);if(root.AcreInteractions?.definitions[action]&&!root.AcreInteractions.eligible(s,action))return null;
  if(action==='fish'&&k.tools.includes('rod')&&(s.campSite?.water||s.homePondV1?.visited)&&k.fish<5){k.fish=Math.min(5,k.fish+1+Math.min(2,Math.floor(k.skills.fishing/100)));k.skills.fishing+=5;return 'Fish +1 · fishing +5 XP';}
  if(action==='cook'&&k.tools.includes('pot')&&k.tools.includes('flint')&&(k.fish>0||s.food>1)&&k.meals<5){if(k.fish>0)k.fish--;else s.food--;k.meals++;k.skills.cooking+=5;s.hp=Math.min(100,s.hp+12+Math.floor(k.skills.cooking/50));return 'Meal +1 · cooking +5 XP';}
  if(action==='roast'&&k.tools.includes('flint')&&s.food>0){s.food--;s.energy=Math.min(100,s.energy+8);s.hp=Math.min(100,s.hp+5);k.skills.cooking+=3;return 'Warm ration · cooking +3 XP';}
  if(action==='tend'&&s.campSite?.kind!=='shelter'&&s.food<=996){const p=s.plots.find(p=>p.growth>=100);if(p){p.growth=0;s.food=Math.min(999,s.food+2+Math.min(1,Math.floor(k.skills.gardening/50)));k.skills.gardening+=5;return 'Harvest · gardening +5 XP';}}
  if(action==='maintain'&&s.materials.scrap>=1&&!s.preparation.charges&&s.bag.some(i=>i.id===s.equipped)){s.materials.scrap--;s.preparation={charges:3,item:s.equipped};return 'Prepared gear · next 3 encounters';}
  if(action==='weave'&&!k.quilt&&k.tools.includes('bedroll')&&k.skills.cooking>=20&&s.wood>=3&&s.materials.scrap>=2){s.wood-=3;s.materials.scrap-=2;k.quilt=true;return 'Field quilt · better energy recovery';}
  return null;
 }
 const activities={read:['Read journal','Review the road and recover energy'],rest:['Rest','Recover energy'],sleep:['Sleep','Recover energy in bedding'],cook:['Cook','Prepare a meal for the road'],fish:['Fish','Store fish and practice fishing'],roast:['Roast','Use a ration for warmth and recovery'],tend:['Harvest','Gather ripe food and practice gardening'],maintain:['Prepare gear','Spend scrap for three prepared encounters'],weave:['Stitch quilt','Improve bedding with wood and scrap'],fire:['Tend fire','Rest beside the fire'],pet:['Companion time','Rest with the companion'],unpack:['Unpack','Prepare the resting place']};
 function duration(action){return ['rest','sleep','fire','pet','read'].includes(action)?24:12;}
 function presentation(s){const task=s.campTask,action=task?.action||s.campAction||'rest',entry=activities[action]||activities.rest;
  if(s.phase==='packing')return {label:task?.phase==='finish'?'Getting up':task?.phase==='move'?'Return to pack':'Pack camp',reason:'Put away camp and continue the road',progress:task?.phase==='work'?Math.min(1,(s.timer||0)/4):0};
  const elapsed=task?.elapsed||0,phase=task?.phase;
  return {label:phase==='arrive'?'Unpack':phase==='move'?'To '+entry[0].toLowerCase():phase==='finish'?'Finish '+entry[0].toLowerCase():phase==='work'&&elapsed<1.3?'Prepare '+entry[0].toLowerCase():entry[0],reason:entry[1],progress:phase==='work'?Math.min(1,elapsed/duration(action)):0};
 }
 function animationTime(task,time){if(!task)return time;const elapsed=task.elapsed;
  if(task.phase!=='work')return elapsed;
  if(elapsed<1.3)return task.action==='sleep'&&elapsed>=.65?elapsed-.65:elapsed;
  // A brief held key pose inside each sustained loop; no effect on reward timing.
  const t=elapsed-1.3,cycle=t%6;return t-Math.floor(t/6)*.4-Math.max(0,Math.min(.4,cycle-3));
 }
 function startMove(s,task,seconds){delete task.workDuration;task.action=choose(s,seconds);if(root.AcreInteractions?.definitions[task.action]&&!root.AcreInteractions.eligible(s,task.action))task.action='rest';const to=point(task.action);task.phase='move';task.elapsed=0;task.path=root.AcreCampLayout?.route([task.x,task.y],to)||[[task.x,156],[to[0],156],to];}
 function step(s,dt,seconds){init(s);let task=s.campTask;
  if(!task){task=s.campTask={phase:'arrive',action:'unpack',elapsed:0,x:92,y:156,path:[]};}
  task.elapsed+=dt;
  if(task.phase==='arrive'){s.campAction='unpack';if(task.elapsed>=3.6)startMove(s,task,seconds);}
  else if(task.phase==='move'){
   const target=task.path[0];s.campAction=target&&target[0]<task.x?'walkLeft':'walk';if(!target){task.phase='work';task.elapsed=0;}else{const dx=target[0]-task.x,dy=target[1]-task.y,d=Math.hypot(dx,dy),step=34*dt;if(d<=step){task.x=target[0];task.y=target[1];task.path.shift();}else{task.x+=dx/d*step;task.y+=dy/d*step;}}
  }else if(task.phase==='work'){
   if(task.action==='walk'&&Math.hypot(task.x-352,task.y-124)<.1)s.homePondV1={version:1,visited:true};
   if(task.workDuration===undefined)task.workDuration=task.action==='sleep'&&s.lifeDay?.enabled&&root.AcreLifeDay.phase(s)==='night'?Math.max(24,Math.min(240,((5-root.AcreLifeDay.hour(s)+24)%24)*30)):duration(task.action);
   const seated=['rest','read','fire','roast','pet','sleep'].includes(task.action);
   s.campAction=task.elapsed<1.3?(seated?(task.elapsed<.65?'sit':task.action==='sleep'?'unpack':task.action):'unpack'):task.action;
   const relaxing=['sleep','rest','pet','fire','read'].includes(task.action);
   s.energy=Math.max(0,Math.min(100,s.energy+dt*(relaxing?(task.action==='sleep'?2.8:2.2)*(s.campKit.quilt?1.15:1):-.12)));
   if(task.elapsed>=task.workDuration){const result=act(s,task.action);root.AcreLifeDay?.completed(s,task.action);if(result)s.campFeedback={text:result,until:s.t+4};task.phase='finish';task.elapsed=0;}
  }else{ s.campAction=['rest','read','sleep','fire','pet','roast'].includes(task.action)?'rise':'turn';if(task.elapsed>=.8)startMove(s,task,seconds); }
  return task.phase==='finish';
 }
 function consume(s){const k=init(s);if(k.meals>0&&s.hp<85){k.meals--;s.hp=Math.min(100,s.hp+15+Math.floor(k.skills.cooking/50));}}
 function trade(s,id,salvage){const item=s.bag.find(i=>i.id===id);if(!item||root.AcreInventory.protectedItem(s,item))return false;s.bag=s.bag.filter(i=>i!==item);if(salvage)s.materials.scrap+=1+item.r*2;else s.coins=(s.coins||0)+2+item.r*4+item.star;return true;}
 function visitPond(s){if(s.lifeDay?.outing||!s.campTask)return false;const t=s.campTask;s.campTask={layoutVersion:1,phase:'move',action:'walk',elapsed:0,x:t.x,y:t.y,path:root.AcreCampLayout.route([t.x,t.y],point('fish'))};return true;}
 root.AcreCamp={visitPond,init,discover,choose,act,step,consume,trade,point,duration,presentation,animationTime};
})(typeof globalThis!=='undefined'?globalThis:this);
