/* Shared logical campsite; world view maps these bounded save coordinates to terrain. */
(function(root){
 const stations={entrance:[92,156],rest:[151,157],fire:[199,157],roast:[199,157],cook:[211,153],sleep:[60,153],maintain:[291,153],weave:[291,153],tend:[372,155],fish:[352,124],pet:[170,158],read:[151,157]};
 const objects={shelter:{center:[60,153],halfWidth:44,halfDepth:14},pack:[92,148],hearth:{center:[234,158],radius:20},bench:[322,153],garden:[406,153]};
 function route(from,to){const path=[],push=p=>{if(!path.length||Math.hypot(p[0]-path.at(-1)[0],p[1]-path.at(-1)[1])>.01)path.push(p.slice());};
  // Station approach lane stays in front of the hearth and its exclusion disk.
  if(Math.hypot(from[0]-to[0],from[1]-to[1])<.01)return[];
  push([from[0],178]);push([to[0],178]);push(to);return path;
 }
 function migrate(s,packing=false){const t=s.campTask;if(!t||t.layoutVersion===1)return;if(t.phase==='move')t.path=route([t.x,t.y],(stations[packing?'entrance':t.action]||stations.rest));t.layoutVersion=1;}
 root.AcreCampLayout={migrate,width:460,height:180,version:1,stations,objects,point:a=>(stations[a]||stations.rest).slice(),route};
})(globalThis);
