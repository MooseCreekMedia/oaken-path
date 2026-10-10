/* This viewer deliberately does NOT load game-state, simulation, UI or persistence. */
globalThis.AcreThree=await import('/vendor/three.module.js');await import('/world-view.js');
const canvas=document.querySelector('#view'),status=document.querySelector('#status'),view=AcreWorldView.create(canvas),owners=new Map();let frame=null,stamp=0,quiet=false;
if(!view){status.textContent='WebGL unavailable · keep using the existing game';}else{
 const channel=new BroadcastChannel('oaken-inspection-v1');channel.onmessage=({data})=>{if(data?.kind!=='frame'||!data.owner||!data.projection?.s)return;const now=performance.now();owners.set(data.owner,now);for(const [id,t]of owners)if(now-t>3000)owners.delete(id);if(owners.size!==1){frame=null;status.textContent='Multiple game owners detected · inspection paused';return;}frame=data.projection;stamp=now;status.textContent='Live · read-only';};
 document.querySelector('#camera').onclick=()=>view.toggleClose();document.querySelector('#follow').onclick=()=>view.recenter();document.querySelector('#quiet').onclick=()=>{quiet=!quiet;document.querySelector('#hint').hidden=quiet;status.style.visibility=quiet?'hidden':'visible';};
 let last=0;function render(t){requestAnimationFrame(render);if(document.hidden||t-last<32)return;last=t;if(!frame)return;if(t-stamp>3000){status.textContent='Owner paused or unavailable · last received moment';return;}view.render(frame);}requestAnimationFrame(render);
 addEventListener('pagehide',()=>{channel.close();view.dispose();},{once:true});globalThis.acreInspector=view;
}
