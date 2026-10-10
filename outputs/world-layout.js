/* Deterministic world coordinates; presentation never settles gameplay. */
(function(root){
 'use strict';
 const LEG=3.4,CHUNK=8;
 function hash(s){let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0)/4294967296;}
 function ground(x,z,seed){const p=hash(seed)*10;return Math.sin(x*.13+p)*.48+Math.sin(x*.37+p)*.13+Math.sin(z*.17+p)*.09;}
 function path(d,seed){const p=hash(seed)*10,z=Math.sin(d*.16+p)*1.15+Math.sin(d*.07+p)*.8;return {x:d,y:ground(d,z,seed),z};}
 function progress(r){
  const valid=r.presentation&&r.presentation.version===1&&Number.isFinite(r.presentation.distance)&&r.presentation.seed===(r.seed||'');
  if(!valid){const leg=r.pending?1:r.state==='travel'?Math.max(0,Math.min(1,(r.timer||0)/7)):0;r.presentation={version:1,seed:r.seed||'',distance:(r.cursor+leg)*LEG,legCursor:r.cursor,legProgress:leg};}
  const p=r.presentation;
  if(p.legCursor!==r.cursor){p.legCursor=r.cursor;p.legProgress=0;}
  return p;
 }
 function advance(r,dt){const p=progress(r),step=Math.min(1-p.legProgress,dt/7);p.legProgress+=step;p.distance+=step*LEG;return p;}
 function campPoint(anchor,point,seed){const base=path(anchor,seed),x=base.x+(point[0]-92)*.018,z=base.z+(point[1]-156)*.04;return{x,y:ground(x,z,seed),z};}
 root.AcreWorldLayout={LEG,CHUNK,hash,ground,path,progress,advance,campPoint};
 if(typeof module!=='undefined')module.exports=root.AcreWorldLayout;
})(globalThis);
