/* Single-simulation planted-step memory, source metres. Renderers are read-only. */
(function(root){'use strict';const CELL=.35,MAX_REGIONS=8,MAX_CELLS=384;
 const safeKey=k=>typeof k==='string'&&k.length<=200&&!['__proto__','prototype','constructor'].includes(k);
 function bounded(m){try{return JSON.stringify(m).length<=256000;}catch{return false;}}
 function valid(m){return !!m&&bounded(m)&&m.version===1&&Number.isSafeInteger(m.revision)&&m.revision>=0&&(m.homeRegion===undefined||safeKey(m.homeRegion))&&m.regions&&typeof m.regions==='object'&&!Array.isArray(m.regions)&&Object.keys(m.regions).length<=MAX_REGIONS&&Object.entries(m.regions).every(([k,r])=>safeKey(k)&&r&&Number.isSafeInteger(r.day)&&r.day>=0&&r.day<=3650000&&r.cells&&typeof r.cells==='object'&&!Array.isArray(r.cells)&&Object.keys(r.cells).length<=MAX_CELLS&&Object.entries(r.cells).every(([k,c])=>/^-?\d{1,9},-?\d{1,9}$/.test(k)&&c&&Number.isFinite(c.heat)&&c.heat>=0&&c.heat<=20&&Number.isSafeInteger(c.day)&&c.day>=0&&c.day<=3650000))&&(m.last===null||m.last&&safeKey(m.last.region)&&[m.last.x,m.last.z,m.last.distance].every(n=>Number.isFinite(n)&&Math.abs(n)<=1e8)&&m.last.distance>=0&&m.last.distance<.29);}
 function init(s){return s.environmentMemoryV1??={version:1,revision:0,regions:{},last:null};}
 function heat(c,day){return c?Math.max(0,c.heat-Math.max(0,day-c.day)*.01):0;}
 const key=(x,z)=>Math.floor(x/CELL)+','+Math.floor(z/CELL);
 function sample(s,{region,x,z,walking,day,home=false}){const m=init(s),old=m.last;if(!safeKey(region)||![x,z,day].every(Number.isFinite))return false;
  if(!walking||!old||old.region!==region){m.last={region,x,z,distance:0};return false;}
  const delta=Math.hypot(x-old.x,z-old.z);m.last={region,x,z,distance:old.distance};if(delta>1){m.last.distance=0;return false;}m.last.distance+=delta;if(m.last.distance<.28)return false;m.last.distance%=.28;
  day=Math.floor(Math.max(0,day));if(home&&!m.homeRegion)m.homeRegion=region;let r=m.regions[region];if(!r){if(Object.keys(m.regions).length>=MAX_REGIONS){const drop=Object.keys(m.regions).filter(k=>k!==m.homeRegion).sort((a,b)=>m.regions[a].day-m.regions[b].day||a.localeCompare(b))[0];delete m.regions[drop];}r=m.regions[region]={day,cells:{}};}r.day=day;const k=key(x,z),c=r.cells[k];if(c&&c.day===day)return false;
  if(!c&&Object.keys(r.cells).length>=MAX_CELLS){const drop=Object.keys(r.cells).sort((a,b)=>heat(r.cells[a],day)-heat(r.cells[b],day)||r.cells[a].day-r.cells[b].day||a.localeCompare(b))[0];delete r.cells[drop];}
  r.cells[k]={heat:Math.min(20,heat(c,day)+1),day};m.revision++;return true;
 }
 function cells(m,region,day){return Object.entries(m?.regions?.[region]?.cells||{}).map(([k,c])=>{const [x,z]=k.split(',').map(Number);return{x:(x+.5)*CELL,z:(z+.5)*CELL,wear:heat(c,day)/20};}).filter(c=>c.wear>.001);}
 function wear(m,region,x,z,day){return heat(m?.regions?.[region]?.cells?.[key(x,z)],day)/20;}
 function position(s,r,mode){const p=root.AcreWorldLayout?.progress(r);if(!p)return null;const origin=p.distance,region=r.seed||s.routeId||'road',o=s.lifeDay?.enabled?s.lifeDay.outing:null;
  if(o?.stage==='hike')return{region,x:origin+o.x,z:o.z,walking:true};
  const h=root.AcreHomeLife?.pose(s);if(h&&(mode==='home'||mode==='camp'))return{region,home:true,x:origin+h.p.x,z:h.p.z,walking:h.action==='walk'&&!h.room};
  const camp=mode==='camp'||mode==='home'||r.state==='packing';if(camp&&s.campTask){const q=root.AcreInteractions?.sourcePoint([s.campTask.x,s.campTask.y])||{x:(s.campTask.x-234)*.019,z:(s.campTask.y-156)*.045};return{region,home:true,x:origin+q.x,z:q.z,walking:['walk','walkLeft'].includes(s.campAction)};}
  return{region,x:origin,z:root.AcreWorldLayout.path(origin,region).z,walking:r.state==='travel'&&!r.pending};
 }
 function step(s,r,mode){const p=position(s,r,mode);if(p)sample(s,{...p,walking:!s.paused&&p.walking,day:root.AcreWorldClock?.date(s.worldClock).absoluteDay||0});}
 root.AcreGroundMemory={CELL,MAX_REGIONS,MAX_CELLS,valid,init,heat,sample,cells,wear,position,step};if(typeof module!=='undefined')module.exports=root.AcreGroundMemory;
})(globalThis);
