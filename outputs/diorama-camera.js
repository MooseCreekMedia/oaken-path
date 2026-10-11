/* View-only input state. Never reads or writes game saves. */
(function(root){'use strict';
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 function create(){let mode='watch',zoom=1,pan={x:0,z:0},orbit={yaw:Math.atan2(5.5,18),pitch:Math.atan2(10,Math.hypot(5.5,18))};const home={...orbit};return{
 get orbit(){return {...orbit}},
 rotate(dx,dy){if(![dx,dy].every(Number.isFinite))return;orbit.yaw+=dx*.012;orbit.pitch=clamp(orbit.pitch+dy*.009,-1.15,1.45)},
 get mode(){return mode},get zoom(){return zoom},get pan(){return {...pan}},
 cycle(){mode=mode==='watch'?'inspect':mode==='inspect'?'glance':'watch';zoom=1;pan={x:0,z:0};return mode},
 wheel(delta){if(Number.isFinite(delta))zoom=clamp(zoom*Math.exp(clamp(delta,-200,200)*.002),.09,2.8)},
 drag(dx,dy,span,height){if(![dx,dy,span,height].every(Number.isFinite)||height<=0)return;pan.x=clamp(pan.x-dx*span/height,-8,8);pan.z=clamp(pan.z-dy*span/height*1.5,-5,5)},
 recenter(){zoom=1;pan={x:0,z:0};orbit={...home}},
 span(aspect){const base={glance:13.4,watch:7.4,inspect:2.05}[mode];return clamp(mode==='glance'?Math.max(20,20/Math.max(.1,aspect))*zoom:base*zoom,1.8,20)}
 };}
 root.AcreDioramaCamera={create};if(typeof module!=='undefined')module.exports=root.AcreDioramaCamera;
})(globalThis);
