/* Truthful source-metre contracts, one actor; existing camp act owns settlement. */
(function(root){'use strict';
 const definitions={read:{object:'camp-seat',verb:'read-journal',dimensions:[.52,.42,.46],required:[],outcome:'existing energy recovery'},rest:{object:'camp-seat',verb:'sit',dimensions:[.52,.42,.46],seat:[0,.42,0],required:[],outcome:'existing energy recovery'},fire:{object:'hearth',verb:'tend',dimensions:[.8,.7,.8],required:['flint'],outcome:'existing energy recovery'},fish:{object:'pond-shore',verb:'fish',dimensions:[3.3,.2,2.1],required:['rod'],outcome:'AcreCamp.act fish'},cook:{object:'hearth',verb:'cook',dimensions:[.8,.7,.8],required:['flint','pot'],outcome:'AcreCamp.act cook'},walk:{object:'ground',verb:'walk',dimensions:[.35,0,.35],required:[],outcome:'planted footfall memory'}};
 // Versioned presentation geography: logical saved tasks remain unchanged.
 function sourcePoint(p){
  const a=[[0,-1.2,-2],[60,-1.2,-2],[92,-1.2,.5],[151,-4.1,3.1],[170,-3.7,3.1],[199,-3.2,3.25],[211,-2.9,3.25],[234,-2.5,3.25],[291,.6,2.1],[352,2.5,3.78],[372,6,-.8],[406,7,-.8],[460,8,.8]];
  let i=1;while(i<a.length-1&&p[0]>a[i][0])i++;const l=a[i-1],r=a[i],t=Math.max(0,Math.min(1,(p[0]-l[0])/(r[0]-l[0])));return{x:l[1]+(r[1]-l[1])*t,z:(l[2]+(r[2]-l[2])*t)*(1-Math.max(0,Math.min(1,(p[1]-156)/22)))+Math.min(4.1,5.1*Math.sqrt(Math.max(.05,1-((l[1]+(r[1]-l[1])*t)/8.5)**2))-.2)*Math.max(0,Math.min(1,(p[1]-156)/22))+Math.min(0,p[1]-156)*.015};
 }

 function eligible(s,a){const d=definitions[a];return !!d&&d.required.every(t=>s.campKit?.tools.includes(t))&&(a!=='fish'||!!(s.campSite?.water||s.homePondV1?.visited));}
 function resolve(s,a){const d=definitions[a];if(!d||!eligible(s,a))return null;const t=s.campTask,p=root.AcreCampLayout?.point(a)||[151,157];return{...d,id:(s.campSite?.key||s.routeId||'camp')+':'+d.object,source:Object.values(sourcePoint(p)),approach:[(p[0]-234)*.019,.99],occupancy:t?.action===a&&t.phase==='work'?'traveler':null,phase:t?.phase||'idle',transactionOwner:'AcreCamp'};}
 root.AcreInteractions={sourcePoint,definitions,eligible,resolve};if(typeof module!=='undefined')module.exports=root.AcreInteractions;
})(globalThis);
