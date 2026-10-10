/* Same-origin, read-only render projection; no saves, ticks or remote endpoint. */
(function(root){'use strict';
 function project(v){const fields=['t','phase','timer','enemy','enemyMax','attackAt','blockUntil','appearance','campTask','campAction','campKit','campSite','plots','reducedMotion'];const state=Object.fromEntries(fields.map(k=>[k,v.s[k]]));const run=Object.fromEntries(['cursor','state','timer','seed','presentation'].map(k=>[k,v.run?.[k]]));if(v.run?.pending)run.pending={kind:v.run.pending.kind,name:v.run.pending.name};return structuredClone({s:state,run,stage:v.stage,seed:v.seed,mode:v.mode,time:v.time,worldTime:v.worldTime,pet:v.pet,item:v.item,gear:v.gear,flash:v.flash,reward:v.reward});}
 function owner(){if(typeof BroadcastChannel==='undefined')return()=>{};const ch=new BroadcastChannel('oaken-inspection-v1'),id=crypto.randomUUID();let last=0;const close=()=>ch.close();addEventListener('pagehide',close,{once:true});return v=>{const now=performance.now();if(now-last<200)return;last=now;ch.postMessage({kind:'frame',owner:id,projection:project(v)});};}
 root.AcreInspectionFeed={owner,project};
 if(typeof module!=='undefined')module.exports=root.AcreInspectionFeed;
})(globalThis);
