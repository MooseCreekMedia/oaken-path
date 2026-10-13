/* Connected home rehearsal. Runs only inside the existing 10Hz owner; no timers or storage. */
(function(root){'use strict';
// Node/edge table is checked against home-layout.json by regression tests and Blender export.
const version=1;
// Same metre-space as Blender. Routes specify actual walkable thresholds and stair treads.
const nodes={camp:[-4.1,.48,3.1],lane:[-1.2,.52,2.2],porch:[-1.2,.78,1.2],door:[-1.2,.78,.65],foyer:[-1.2,.78,-.4],kitchen:[-2.65,.78,-.3],plants:[-.25,.78,-2],stairs:[-.8,.78,-.6],loft:[-.8,3.25,-3.5],bed:[-1.7,3.25,-2],cellarStairs:[-3.55,.78,-1.25],cellarLanding:[-3.55,-1.67,-3.9],cellar:[-1.2,-1.67,-2],serviceDoor:[-1.2,-1.67,.8],workshop:[-1.2,-2.92,2.9],pondLane:[2,.52,3.3],pond:[2.5,.52,3.3],dockLane:[6.1,.65,3.5],dock:[6.1,.8,2.5]};
const edges=[['camp','lane'],['lane','porch'],['porch','door'],['door','foyer'],['foyer','kitchen'],['foyer','plants'],['foyer','stairs'],['stairs','loft'],['loft','bed'],['foyer','cellarStairs'],['cellarStairs','cellarLanding'],['cellarLanding','cellar'],['cellar','serviceDoor'],['serviceDoor','workshop'],['lane','pondLane'],['pondLane','pond'],['pondLane','dockLane'],['dockLane','dock']];
const schedule=[['kitchen','cook',24],['plants','read',26],['bed','sleep',40],['cellar','read',20],['workshop','maintain',22],['pond','fish',36],['dock','read',22],['camp','rest',30]];
function route(from,to){if(!nodes[from]||!nodes[to])return null;let q=[[from]],seen=new Set([from]);while(q.length){const path=q.shift(),at=path.at(-1);if(at===to)return path.slice(1).map(id=>({id,p:nodes[id].slice()}));for(const[a,b]of edges){const next=a===at?b:b===at?a:null;if(next&&!seen.has(next)){seen.add(next);q.push([...path,next]);}}}return null;}
function legacyKitchen(p){return Array.isArray(p)&&p[0]===-2.65&&p[1]===.78&&p[2]===-1.05;}
function valid(h){return !!h&&h.version===version&&typeof h.enabled==='boolean'&&nodes[h.node]&&Array.isArray(h.p)&&h.p.length===3&&h.p.every(Number.isFinite)&&h.p.every(x=>Math.abs(x)<20)&&Number.isInteger(h.index)&&h.index>=0&&h.index<schedule.length&&['move','prepare','work','finish'].includes(h.phase)&&Number.isFinite(h.elapsed)&&h.elapsed>=0&&Array.isArray(h.path)&&h.path.length<30&&h.path.every(v=>nodes[v.id]&&Array.isArray(v.p)&&v.p.length===3&&(v.p.every((x,i)=>x===nodes[v.id][i])||(v.id==='kitchen'&&legacyKitchen(v.p))));}
// One known geometry correction; preserve current action, elapsed time, history and resources.
function reconcileKitchen(h){if(!h||h.version!==1)return;if(Array.isArray(h.path))for(const n of h.path)if(n&&n.id==='kitchen'&&legacyKitchen(n.p))n.p=nodes.kitchen.slice();if(h.node==='kitchen'&&legacyKitchen(h.p))h.p=nodes.kitchen.slice();}
function begin(s){reconcileKitchen(s.homeLifeV1);if(s.lifeDay?.outing)return false;let h=s.homeLifeV1;if(!valid(h))h=s.homeLifeV1={version,enabled:false,node:'camp',p:nodes.camp.slice(),index:0,phase:'finish',elapsed:0,path:[],completed:0};h.enabled=!h.enabled;return true;}
function action(h,s){let a=schedule[h.index][1];if(root.AcreInteractions?.definitions[a]&&!root.AcreInteractions.eligible(s,a))a='read';return a;}
function step(s,dt){reconcileKitchen(s.homeLifeV1);const h=s.homeLifeV1;if(!valid(h)||!h.enabled)return false;dt=Math.max(0,Math.min(.25,dt));h.elapsed+=dt;
 if(h.phase==='finish'&&h.elapsed>=1.3){h.index=(h.index+1)%schedule.length;h.path=route(h.node,schedule[h.index][0])||[];h.phase='move';h.elapsed=0;}
 if(h.phase==='move'){const target=h.path[0];s.campAction='walk';if(!target){h.phase='prepare';h.elapsed=0;}else{const d=Math.hypot(...h.p.map((x,i)=>target.p[i]-x)),u=Math.min(1,.75*dt/Math.max(.001,d));h.p=h.p.map((x,i)=>x+(target.p[i]-x)*u);if(u===1){h.node=target.id;h.path.shift();}}}
 else if(h.phase==='prepare'){s.campAction='unpack';if(h.elapsed>=1.3){h.phase='work';h.elapsed=0;if(h.node==='pond')s.homePondV1={version:1,visited:true};}}
 else if(h.phase==='work'){const a=action(h,s);s.campAction=a;if(['read','rest','sleep'].includes(a))s.energy=Math.min(100,s.energy+dt*(a==='sleep'?2.8:2.2));if(h.elapsed>=schedule[h.index][2]){const result=root.AcreCamp.act(s,a);if(result)s.campFeedback={text:result,until:s.t+4};h.completed=(h.completed||0)+1;h.phase='finish';h.elapsed=0;}}
 else if(h.phase==='finish')s.campAction='rise';return true;
}
function pose(s){const h=s.homeLifeV1;if(!valid(h)||!h.enabled)return null;const p=h.node==='kitchen'&&legacyKitchen(h.p)?nodes.kitchen:h.p;return {p:{x:p[0],y:p[1],z:p[2]},room:['bed','loft'].includes(h.node)?'loft':['cellar','cellarLanding','serviceDoor','workshop'].includes(h.node)?h.node==='workshop'?'workshop':'cellar':['foyer','door','kitchen','plants','stairs','cellarStairs'].includes(h.node)?'foyer':null,action:h.phase==='work'?action(h,s):h.phase==='move'?'walk':h.phase==='finish'?'rise':'unpack',elapsed:h.elapsed};}
// Atomic useful upgrade, no rewards, one payment, stable saved identity.
function repair(s){if(s.homeRepairV1?.feeder)return false;if(s.wood<3||s.materials.scrap<2)return false;s.wood-=3;s.materials.scrap-=2;s.homeRepairV1={version:1,feeder:true};return true;}
root.AcreHomeLife={version,nodes,edges,schedule,route,valid,begin,step,pose,repair};
})(globalThis);
