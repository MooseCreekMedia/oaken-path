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
 // A bounded VIEW of a local region, not a finite narrative universe. Saved route
 // distance stays authoritative; this continuous projection only places its actors.
 const diorama={
  radius(a,seed){return 1+.065*Math.sin(a*3+hash(seed)*6)+.045*Math.cos(a*5+hash(seed+'rim')*6);},
  rim(a,seed,scale=1){const q=this.radius(a,seed)*scale;return{x:Math.cos(a)*7*q,z:Math.sin(a)*4.3*q};},
  height(x,z,seed){const p=hash(seed)*6;const h=.32+.25*(1-Math.min(1,(x/7)**2+(z/4.3)**2))+.16*Math.sin(x*.65+p)*Math.cos(z*.7)+.95*Math.exp(-((x+3.2)**2/7+(z+2.4)**2/2));const pond=Math.hypot((x-1.8)/1.25,(z+2.8)/.72),blend=Math.max(0,Math.min(1,(1.15-pond)/.35));return h*(1-blend)+.26*blend;},
  point(x,z,seed){return{x,y:this.height(x,z,seed),z};},
  route(distance,seed){const a=distance/4.6+hash(seed)*Math.PI*2;return this.point(4.5*Math.sin(a),1.8*Math.cos(a)+.3,seed);},
  camp(point,seed){return this.point((point[0]-234)*.019,(point[1]-156)*.045,seed);},
  field(x,z,seed,origin=0,water=false,homeOffset=0){const base=(u,v)=>Math.max(.4,.4+.3*Math.sin((u+origin)*.19+hash(seed)*6)+.13*Math.cos(v*.6+(u+origin)*.07)+.8*Math.exp(-((u+origin+1.1)**2/3+(v+3.2)**2/.8)));const h=base(x,z),t=Math.max(0,Math.min(1,Math.max(Math.abs(x+homeOffset+3.1)/1.5,Math.abs(z+1.15)/1.8)-.8));let out=base(-3.1-homeOffset,-1.15)*(1-t)+h*t;if(water){const pond=Math.hypot((x+homeOffset-2.1)/1.65,(z+2.4)/1.05),blend=Math.max(0,Math.min(1,(1.15-pond)/.3));out=out*(1-blend)+(base(2.1-homeOffset,-2.4)-.35)*blend;const end=this.rim(-.42,seed),start=3.2-homeOffset,endX=end.x-homeOffset,q=Math.max(0,Math.min(1,(x-start)/(endX-start))),cz=-2.4+(end.z+2.4)*q,cut=Math.max(0,1-Math.abs(z-cz)/.22);if(x>=start&&x<=endX+.1)out=out*(1-cut)+(base(2.1-homeOffset,-2.4)-.15-.055*q)*cut;}return out;},
  expedition(distance,seed,origin=distance){const x=distance-origin,z=path(distance,seed).z;return{x,y:this.field(x,z,seed,origin),z};},
  shelterFloor(x,z,sleep=false){if(x< -4.3||x> -1.9||z< -2.55||z>1.1)return 0;if(z<.25)return sleep?.5:.24;if(Math.abs(x+3.1)<.67)return .15*Math.max(0,Math.min(1,(1.1-z)/.18));return 0;},
  streamKey(distance,seed){return seed+':segment:'+Math.floor(distance/8);},
  placedPack(seed){return this.camp([126,166],seed);},
  contains(x,z,seed){const a=Math.atan2(z/4.3,x/7);return Math.hypot(x/7,z/4.3)<=this.radius(a,seed);},
  views:{glance:13.4,watch:5.2,inspect:2.05}
 };
 root.AcreWorldLayout={LEG,CHUNK,hash,ground,path,progress,advance,campPoint,diorama};
 if(typeof module!=='undefined')module.exports=root.AcreWorldLayout;
})(globalThis);
