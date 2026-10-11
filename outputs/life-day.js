/* Optional bounded home-day preview. The existing 10Hz owner is the only clock
 * and AcreCamp.act is the only station transaction. No offline work or rewards. */
(function(root){'use strict';
 const DAY=720,has=(s,t)=>s.campKit?.tools.includes(t);
 function init(s){s.lifeDay??={version:1,enabled:false,seconds:0,done:{},lastOuting:-1,outing:null};return s.lifeDay;}
 function hour(s){return (6+(s.lifeDay?.seconds||0)/30)%24;}
 function phase(s){const h=hour(s);return h<5||h>=21?'night':h<8?'dawn':h<12?'morning':h<17?'afternoon':'evening';}
 function day(s){return Math.floor(((s.lifeDay?.seconds||0)+180)/DAY);}
 function key(s,a){return day(s)+':'+phase(s)+':'+a;}
 function choose(s){const l=s.lifeDay;if(!l?.enabled)return null;const p=phase(s),k=s.campKit;
  if(p==='night'||s.hp<85||s.energy<55)return has(s,'bedroll')?'sleep':'rest';
  const available={cook:has(s,'pot')&&has(s,'flint')&&(k.fish>0||s.food>1)&&k.meals<5,fish:has(s,'rod')&&(s.campSite?.water||s.homePondV1?.visited)&&k.fish<5,tend:s.campSite?.kind!=='shelter'&&s.plots?.some(p=>p.growth>=100)&&s.food<=996,maintain:!s.preparation.charges&&s.materials.scrap>0&&s.bag.some(i=>i.id===s.equipped)};
  const order=p==='dawn'?['cook','maintain']:p==='morning'?['fish','cook','tend']:p==='afternoon'?['tend','maintain']:['cook'];
  return order.find(a=>available[a]&&!l.done[key(s,a)])||(p==='evening'?'pet':s.campTask?.action==='fire'?'read':has(s,'flint')?'fire':'rest');
 }
 function completed(s,a){if(s.lifeDay?.enabled)s.lifeDay.done[key(s,a)]=true;}
 function toggle(s,on){const l=init(s);l.enabled=!!on;return l;}
 function step(s,dt,r,mode){const l=init(s);if(!l.enabled)return false;l.seconds+=Math.min(.25,Math.max(0,dt));
  // Keep only two days of bounded completion markers. No simulated offline chores.
  for(const k of Object.keys(l.done))if(+k.split(':')[0]<day(s)-1)delete l.done[k];
  if(mode!=='camp'&&mode!=='home')return false;
  if(!l.outing&&phase(s)==='afternoon'&&l.lastOuting<day(s)&&s.hp>=85&&s.energy>=70&&!r.pending&&s.campTask?.phase==='finish'){
   l.lastOuting=day(s);l.outing={stage:'leave',elapsed:0,x:0,z:.99,offset:0,travel:0,returning:false};
   const t=s.campTask;t.path=root.AcreCampLayout.route([t.x,t.y],[440,178]);t.phase='finish';t.elapsed=0;
  }
  const o=l.outing;if(!o)return false;const t=s.campTask;o.elapsed+=dt;
  if(o.stage==='leave'||o.stage==='enter'){
   if(o.elapsed<.8){s.campAction='rise';return true;}
   let budget=34*dt;s.campAction='walk';while(t.path.length&&budget>0){const to=t.path[0],dx=to[0]-t.x,dy=to[1]-t.y,d=Math.hypot(dx,dy);s.campAction=dx<0?'walkLeft':'walk';if(d<=budget){t.x=to[0];t.y=to[1];t.path.shift();budget-=d;}else{t.x+=dx/d*budget;t.y+=dy/d*budget;budget=0;}}
   if(!t.path.length){if(o.stage==='enter'){l.outing=null;t.phase='arrive';t.action='unpack';t.elapsed=0;}else{o.stage='hike';o.elapsed=0;o.x=3.914;o.z=.99;}}
  }else{
   s.campAction=o.returning?'walkLeft':'walk';const speed=.45;o.travel+=dt*speed;
   o.x=Math.max(3.914,Math.min(23.914,o.x+(o.returning?-1:1)*dt*speed));o.z=.99+Math.sin((o.x-3.914)*.22)*.55;o.offset=Math.max(0,o.x-3.914);s.energy=Math.max(0,s.energy-dt*.04);
   if(o.x>=23.914||s.energy<35)o.returning=true;
   if(o.returning&&o.x<=3.914){o.stage='enter';o.offset=0;o.elapsed=0;t.path=root.AcreCampLayout.route([t.x,t.y],[92,156]);}
  }
  return true;
 }
 function fishing(t){const clamp=n=>Math.max(0,Math.min(1,n));return t<1.3?{stage:'prepare',reach:0,frame:3}:t<2.6?{stage:'cast',reach:clamp((t-1.3)/1.3),frame:0}:t<3.4?{stage:'settle',reach:1,frame:1}:t<8.5?{stage:'wait',reach:1,frame:1}:t<9.3?{stage:'bite',reach:1,frame:2}:t<11.4?{stage:'reel',reach:1-clamp((t-9.3)/2.1),frame:2}:t<12?{stage:'land',reach:0,frame:3}:{stage:'finish',reach:0,frame:3};}
 function presentation(s){const l=s.lifeDay;if(!l?.enabled)return null;const h=hour(s),o=l.outing;return {label:(o?(o.returning||o.stage==='enter'?'Walk home':'Local hike'):phase(s))+' · '+String(Math.floor(h)).padStart(2,'0')+':'+String(Math.floor(h%1*60)).padStart(2,'0')+(o?'':' · '+(root.AcreCamp?.presentation(s).label||'Rest')),reason:o?'A short nearby walk, returning to this same home':'Optional 12-minute home day · existing tool-gated activities',progress:(l.seconds%DAY)/DAY};}
 root.AcreLifeDay={DAY,init,hour,phase,day,choose,completed,toggle,step,presentation,fishing};if(typeof module!=='undefined')module.exports=root.AcreLifeDay;
})(globalThis);
