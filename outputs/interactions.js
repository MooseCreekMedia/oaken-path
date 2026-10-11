/* Truthful source-metre contracts, one actor; existing camp act owns settlement. */
(function(root){'use strict';
 const definitions={rest:{object:'camp-seat',verb:'sit',dimensions:[.52,.42,.46],seat:[0,.42,0],required:[],outcome:'existing energy recovery'},fire:{object:'hearth',verb:'tend',dimensions:[.8,.7,.8],required:['flint'],outcome:'existing energy recovery'},fish:{object:'pond-shore',verb:'fish',dimensions:[3.3,.2,2.1],required:['rod'],outcome:'AcreCamp.act fish'},cook:{object:'hearth',verb:'cook',dimensions:[.8,.7,.8],required:['flint','pot'],outcome:'AcreCamp.act cook'},walk:{object:'ground',verb:'walk',dimensions:[.35,0,.35],required:[],outcome:'planted footfall memory'}};
 function sourcePoint(p){let x=(p[0]-234)*.019,z=(p[1]-156)*.045;if(p[0]<=92){const t=Math.max(0,Math.min(1,(p[0]-60)/32));x=-3.1;z=-1.15+t*1.75+(p[1]-153)*.1;}return{x,z};}
 function eligible(s,a){const d=definitions[a];return !!d&&d.required.every(t=>s.campKit?.tools.includes(t))&&(a!=='fish'||!!s.campSite?.water);}
 function resolve(s,a){const d=definitions[a];if(!d||!eligible(s,a))return null;const t=s.campTask,p=root.AcreCampLayout?.point(a)||[151,157];return{...d,id:(s.campSite?.key||s.routeId||'camp')+':'+d.object,source:Object.values(sourcePoint(p)),approach:[(p[0]-234)*.019,.99],occupancy:t?.action===a&&t.phase==='work'?'traveler':null,phase:t?.phase||'idle',transactionOwner:'AcreCamp'};}
 root.AcreInteractions={sourcePoint,definitions,eligible,resolve};if(typeof module!=='undefined')module.exports=root.AcreInteractions;
})(globalThis);
