/* Wide camp renderer. Original pixel scenery; camera fixed, effects bounded. */
(function(root){
 const backgrounds=new Map(),lights=new Map();
 const rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 function poly(g,p,c){g.fillStyle=c;g.beginPath();g.moveTo(...p[0]);for(const xy of p.slice(1))g.lineTo(...xy);g.closePath();g.fill()}
 const rand=(seed,i)=>root.JourneyEngine.random(seed,i);
 function canvas(){const c=document.createElement('canvas');c.width=460;c.height=180;return c;}
 function glow(g,x,y,color,r){const key=color+r;if(!lights.has(key)){const c=document.createElement('canvas');c.width=c.height=r*2;const q=c.getContext('2d'),gr=q.createRadialGradient(r,r,0,r,r,r);gr.addColorStop(0,color+'55');gr.addColorStop(.5,color+'22');gr.addColorStop(1,color+'00');q.fillStyle=gr;q.fillRect(0,0,r*2,r*2);if(lights.size>=12)lights.delete(lights.keys().next().value);lights.set(key,c);}g.drawImage(lights.get(key),Math.round(x-r),Math.round(y-r));}
 function background(v,night){const cave=v.s.campSite?.kind==='shelter',neon=v.stage?.biome==='neon'||v.stage?.biome==='city',key=JSON.stringify([cave,neon,night,v.seed,!!v.s.campSite?.water,v.s.campSite?.key||v.stage?.name]); if(backgrounds.has(key))return backgrounds.get(key);
  const c=canvas(),g=c.getContext('2d'),seed=(v.seed||'camp')+':'+(v.s.campSite?.key||v.stage?.name||'');
  for(let y=0;y<180;y++)rect(g,0,y,460,1,cave?(y<100?'#172838':'#293d43'):night?(y<35?'#15283d':y<70?'#29394d':y<108?'#45616b':'#354b4c'):(y<35?'#738f9b':y<70?'#a9b9b0':y<108?'#7e9c9b':'#50665b'));
  if(cave){
   for(let i=0;i<10;i++){const x=i*53-16,h=35+rand(seed,i)*40;poly(g,[[x,0],[x+41,0],[x+34,h+45],[x+20,h+55],[x+7,h+42]],'#1e3341');rect(g,x+12,0,4,h+37,'#314a56');rect(g,x+7,0,2,h+22,'#43616a');}
   for(let i=0;i<4;i++){const x=100+i*95;poly(g,[[x,111],[x+9,64],[x+18,109]],'#365966');rect(g,x+10,78,2,24,'#8fb8b9');}
   rect(g,130,106,310,12,'#213d48');
  }else{
   for(let layer=0;layer<3;layer++){const pts=[[0,104]];for(let i=0;i<=12;i++)pts.push([i*42,39+layer*17+rand(seed,30+layer*14+i)*(23-layer*3)]);pts.push([460,120],[0,120]);poly(g,pts,night?['#2c3c53','#344e5e','#3d6066'][layer]:['#71858e','#6e8b8c','#517b78'][layer]);}
   if(v.s.campSite?.water){rect(g,55,86,405,38,night?'#3f6875':'#719da0');for(let i=0;i<55;i++){const x=55+rand(seed,180+i)*400,y=87+rand(seed,260+i)*35;rect(g,x,y,7+rand(seed,i)*26,1,night?'#607e86':'#9eb9ae');}}
   if(neon){for(let i=0;i<12;i++){const x=95+i*31,h=20+rand(seed,i)*47;rect(g,x,82-h,24,h,'#273344');for(let j=0;j<3;j++)rect(g,x+4+j*6,88-h,2,h-13,j%2?'#b17ba3':'#79a9ad');}}
  }
  poly(g,[[0,118],[63,108],[123,119],[188,115],[258,123],[335,117],[460,121],[460,180],[0,180]],cave?'#354446':'#486050');
  poly(g,[[0,140],[74,126],[142,134],[226,128],[306,138],[460,127],[460,180],[0,180]],cave?'#3a4747':'#63715a');
  poly(g,[[72,180],[96,142],[132,137],[197,150],[307,143],[366,147],[400,180]],'#8a7c61');
  poly(g,[[88,180],[111,150],[145,146],[199,159],[306,152],[364,156],[385,180]],'#9b8969');
  for(let i=0;i<90;i++){const x=rand(seed,i+400)*460,y=124+rand(seed,i+500)*55;rect(g,x,y,2+rand(seed,i)*4,1,i%3===0?'#b5aa82':'#526451');}
  if(!cave){poly(g,[[0,0],[48,0],[40,40],[25,72],[13,116],[0,125]],'#243b3f');rect(g,5,55,7,77,'#42605a');for(let i=0;i<14;i++){const x=rand(seed,i+700)*115,y=rand(seed,i+720)*36;rect(g,x-20,y,30,12,i%2?'#294b4b':'#355951');}}
  if(backgrounds.size>=16)backgrounds.delete(backgrounds.keys().next().value);backgrounds.set(key,c);return c;
 }
 function tent(g,progress,quilt,owned){const scale=Math.max(.06,progress);g.save();g.translate(50,157);g.scale(Math.max(.25,scale),scale);g.translate(-50,-157);
  poly(g,[[-125,151],[-101,77],[19,65],[87,116],[76,157]],'#263336');
  poly(g,[[-122,148],[-97,79],[18,68],[77,115],[71,153]],'#9d7854');
  poly(g,[[-99,80],[18,68],[41,113],[-122,148]],'#bd9768');
  poly(g,[[18,68],[41,113],[77,115]],'#e1bd83');
  poly(g,[[41,113],[77,115],[71,153],[42,154]],'#d2ad77');
  poly(g,[[45,118],[71,119],[66,152],[44,153]],'#24363b');
  poly(g,[[48,121],[58,123],[54,150],[44,153]],'#172b32');
  rect(g,-2,111,43,2,'#e3c593');rect(g,38,115,3,40,'#e6c993');
  for(let i=0;i<7;i++)rect(g,-100+i*23,146,13,1,'#c5a777');
  if(owned){rect(g,29,151,52,5,quilt?'#957f99':'#668d85');rect(g,33,149,16,5,'#d5c8a2');for(let i=0;i<4;i++)rect(g,51+i*7,152,2,3,'#b3b79d');}g.restore();
 }
 function props(g,s,t){const has=k=>s.campKit?.tools.includes(k),f=s.reducedMotion?1:Math.floor(t*8)%4;
  if(s.campSite?.water){rect(g,322,121,73,7,'#594f45');for(let i=0;i<8;i++)rect(g,323+i*9,121,7,2,'#b7a27c');rect(g,329,127,3,7,'#485d59');rect(g,386,127,3,7,'#485d59');}
  rect(g,125,147,53,5,'#483a32');rect(g,128,143,48,6,'#a58158');rect(g,131,143,44,1,'#caa77a');rect(g,132,151,3,15,'#3f4038');rect(g,169,151,3,15,'#3f4038');
  if(has('flint')){rect(g,215,155,40,5,'#483e37');for(let i=0;i<8;i++)rect(g,211+i*7,158+(i%2)*2,6,3,'#9a9b86');
   rect(g,223,152,24,3,'#352c30');poly(g,[[218,155],[225,138-f],[231,145],[238,128+f],[246,145],[251,155]],'#c3663b');poly(g,[[223,154],[231,142],[237,136-f],[244,154]],'#f5ae59');poly(g,[[230,154],[236,145],[240,154]],'#ffe4a2');
  }
  if(has('pot')){rect(g,238,128,3,22,'#473e35');rect(g,235,129,26,2,'#a68a68');rect(g,253,131,2,6,'#bcb398');rect(g,243,138,23,10,'#1c323b');rect(g,245,137,19,3,'#b2c3b4');rect(g,246,141,4,6,'#668489');if(!s.reducedMotion)for(let i=0;i<3;i++)rect(g,248+i*5,129-(t*3+i*5)%15,2,4,'#adb6aa');}
  if(s.preparation?.charges>0||s.materials?.scrap>0||s.campKit?.tools.includes('bedroll')){rect(g,300,146,49,6,'#b4986e');rect(g,304,152,4,17,'#695b47');rect(g,340,152,4,17,'#695b47');rect(g,304,143,13,3,'#9fb2ae');rect(g,326,143,17,3,'#7b7772');}
  if(s.campSite?.kind!=='shelter')for(let i=0;i<Math.min(2,s.plots?.length||0);i++){const x=395+i*29;rect(g,x,153,23,9,'#8d6d49');rect(g,x-1,151,25,3,'#bb9868');rect(g,x+2,150,19,2,'#443c32');const h=4+Math.floor((s.plots[i].growth||0)/12);rect(g,x+10,150-h,2,h,'#9bab6d');for(let k=0;k<3;k++)rect(g,x+5+(k%2)*8,148-h+k*4,8,3,'#79935c');if(s.plots[i].growth>=100)rect(g,x+12,139-h,4,5,'#dc9975');}
  const favorites=(s.bag||[]).filter(i=>i.favorite).slice(0,4),treasures=favorites.length?favorites:(s.trophies||[]).slice(-4);
  if(treasures.length){rect(g,430,40,2,111,'#76634e');rect(g,454,40,2,111,'#76634e');for(let i=0;i<treasures.length;i++){rect(g,429,64+i*23,28,2,'#a6916f');const obj=root.AcreInventory&&favorites.length?root.AcreInventory.view(treasures[i]):treasures[i];g.save();g.translate(431,43+i*23);g.scale(.55,.55);root.AcreRenderer.icon(g,obj||{});g.restore();}}

 }
 function moon(v){const hour=((v.worldTime||0)/3600)%24,p=((hour+6)%24)/12;return[140+p*220,34-Math.sin(p*Math.PI)*20];}
 function atmosphere(g,v,night){const t=v.s.reducedMotion?0:v.time,cave=v.s.campSite?.kind==='shelter',seed=v.seed||'camp';
  if(!cave){if(night){for(let i=0;i<28;i++)rect(g,90+rand(seed,i+900)*370,8+rand(seed,i+1000)*55,1,i%5===0?2:1,i%3?'#c3cabc':'#8dabb3');const m=moon(v),phase=((v.worldTime||0)/86400/29.5)%1;rect(g,m[0],m[1],10,10,'#d9d8bb');rect(g,m[0]+(phase<.5?0:5),m[1],Math.round(Math.abs(.5-phase)*16),10,'#243a50');}
   else{for(let i=0;i<3;i++){const x=(70+i*153+t*.25)%510-30;rect(g,x,22+i*9,47,4,'#b3c6bb');rect(g,x+8,18+i*9,26,4,'#becdc0');}}
   const rain=rand(seed,1500)>.75;if(rain&&!v.s.reducedMotion)for(let i=0;i<28;i++){const x=(rand(seed,i+1600)*460-t*17)%460,y=(rand(seed,i+1700)*180+t*70)%180;if(x>90)rect(g,x,y,1,4,'#94b4b7');}
   if(!v.s.reducedMotion&&night)for(let i=0;i<5;i++)rect(g,275+i*27+Math.sin(t*.3+i)*7,119+Math.sin(t*.5+i)*9,1,1,'#e3d69b');
   if(!v.s.reducedMotion&&night&&Math.floor(t/60)%7===3){const p=t%60;if(p<1.2){rect(g,260+p*65,25+p*16,13,1,'#ebddaa');rect(g,271+p*65,25+p*16,2,2,'#fff0ce');}}
   if(!v.s.reducedMotion&&!night){const x=(t*3)%520-20,y=50+Math.sin(t*.35)*3;poly(g,[[x,y],[x+3,y-2],[x+6,y],[x+9,y-2],[x+12,y]],'#526e73');}
  }
 }
 function draw(g,v){const s=v.s,t=v.time||0,hour=((v.worldTime||0)/3600)%24,night=hour<7||hour>18;
  g.imageSmoothingEnabled=false;g.drawImage(background(v,night),0,0);atmosphere(g,v,night);
  const packing=s.phase==='packing',arriving=s.campTask?.phase==='arrive',progress=packing?1-Math.min(1,(s.timer||0)/4):arriving?Math.min(1,s.campTask.elapsed/2):1;
  if(s.campSite?.water){g.save();g.beginPath();g.rect(55,86,405,38);g.clip();for(let i=0;i<10;i++){const x=226+Math.round(Math.sin(t*.4+i)*3);rect(g,x-i*2,106+i*2,8+i*4,1,i%2?'#a58e71':'#b9a784');}if(night){for(let i=0;i<7;i++)rect(g,moon(v)[0]-i,92+i*3,12+i*2,1,'#aab5a2');}g.restore();}
  tent(g,progress,s.campKit?.quilt,s.campKit?.tools.includes('bedroll'));props(g,s,t);
  const task=s.campTask,action=packing?(['move','finish'].includes(task?.phase)?s.campAction:'packing'):s.campAction||'rest',at=task?[task.x,task.y]:root.AcreCampLayout.point(action);
  rect(g,at[0]-24,at[1]+1,52,4,'#495447');
  if(s.campKit?.tools.includes('flint'))glow(g,234,146,'#ffb56b',65);
  g.save();g.translate(Math.round(at[0]),Math.round(at[1]));g.scale(2,2);root.AcreActor.draw(g,0,0,s.appearance,v.item,action,root.AcreCamp?.animationTime(task,t)??(task?task.elapsed:t),v.gear||{},{quilt:s.campKit?.quilt});g.restore();
  g.save();const petSleep=action==='sleep';g.translate(177,168);if(petSleep){g.translate(0,-3);g.rotate(-Math.PI/2);}root.AcreRenderer.pet(g,0,0,v.pet||{},s.reducedMotion?0:petSleep?0:t*.35);if(action==='cook'){rect(g,9,-8,9,3,'#d2ad77');rect(g,11,-10,4,2,'#e5d6a8');}g.restore();
  if(action==='fish'){const pose=root.AcrePoseSource.poses.fish[root.AcreActor.frame('fish',root.AcreCamp?.animationTime(task,t)??(task?task.elapsed:t))],a=-.45,tip=[at[0]+2*(pose[15]+13*Math.cos(a)+6*Math.sin(a)),at[1]+2*(pose[16]+3+13*Math.sin(a)-6*Math.cos(a))];g.strokeStyle='#c1d3b9';g.lineWidth=1;g.beginPath();g.moveTo(tip[0],tip[1]);g.lineTo(415,106);g.stroke();rect(g,413,105,3,2,'#e3b475');}
  if(v.item?.glow){const color=typeof v.item.glow==='string'?v.item.glow:v.item.glow.color,source=root.AcreActor.emitter([0,0],action,root.AcreCamp?.animationTime(task,t)??(task?task.elapsed:t),v.item);glow(g,at[0]+source[0]*2,at[1]+source[1]*2,/^#[0-9a-f]{6}$/i.test(color)?color:'#a3d1cb',32);}
  if(s.campFeedback?.until>s.t){const text=s.campFeedback.text;rect(g,174,171,Math.min(280,text.length*5+10),9,'#20373d');g.font='8px monospace';g.fillStyle='#efdbab';g.fillText(text,179,178);}
  g.font='8px monospace';rect(g,106,3,Math.min(210,(v.stage?.name?.length||8)*5+9),12,'#203744');g.fillStyle='#e9dfbb';g.fillText(v.stage?.name||'Roadside camp',110,12);
  rect(g,395,3,61,12,'#203744');g.fillStyle='#e9dfbb';g.fillText('D'+(1+Math.floor((v.worldTime||0)/86400))+' '+String(Math.floor(hour)).padStart(2,'0')+':'+String(Math.floor((v.worldTime||0)/60)%60).padStart(2,'0'),398,12);
  return {cache:backgrounds.size,lights:lights.size,action,actorCache:root.AcreActor.cacheSize()};
 }
 const old=root.AcreRenderer.create;root.AcreRenderer.create=function(target){const base=canvas();base.width=320;const legacy=old(base),g=target.getContext('2d');target.width=460;target.height=180;return v=>{if(['camp','home'].includes(v.mode)||v.s.phase==='packing')return draw(g,v);const result=legacy(v);g.fillStyle='#223944';g.fillRect(0,0,460,180);g.drawImage(base,70,0);return result;};};
 root.AcreVisualCamp={draw,cacheSize:()=>backgrounds.size};
})(globalThis);
