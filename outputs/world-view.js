/* A single GPU view of the existing simulation. Locally bundled Three.js r180. */
(function(root){
 'use strict';
 const T=root.AcreThree,L=root.AcreWorldLayout;
 const palettes={meadow:['#b4cbc5','#6e8765','#b7aa7f','#294f44'],goldwood:['#d0c8ab','#89905c','#c8ba80','#606a40'],river:['#b0cbc8','#6c8f79','#c4b590','#355e57'],alpine:['#b6cbd2','#78919a','#b3b3a0','#344f60'],snow:['#c1d3de','#a6b8bd','#d9d5bd','#50667b'],cavern:['#1b293d','#364d50','#7f8271','#20343d'],neon:['#202d47','#3f6267','#667078','#26334d'],city:['#a5bcc1','#71857d','#afa98b','#3b5964'],ruins:['#a7b9b6','#7d8b73','#b9ac83','#405a55']};
 function create(canvas){
  let renderer;
  try{renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'low-power',preserveDrawingBuffer:false});}catch(e){console.warn('Miniature renderer unavailable; preserved Canvas view',e);return null;}
  renderer.setPixelRatio(1);renderer.outputColorSpace=T.SRGBColorSpace;
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-6.4,6.4,2.5,-2.5,.1,160);
  scene.fog=new T.Fog('#b4cbc5',13,48);
  const ambient=new T.HemisphereLight('#e3e6ce','#384d59',2.1),sunlight=new T.DirectionalLight('#ffe4b2',2.1);sunlight.position.set(-8,16,9);scene.add(ambient,sunlight);
  const resources=new Set(),chunks=new Map(),mats={};let disposed=false,lost=false,lastSeed=null,lastBiome=null,lastDistance=null,cameraX=null,campBlend=0,lastTime=0,lastVisualStamp=0,lastRenderStamp=0,farBand=null;
  const intervals=[],costs=[];let frameCount=0;
  function keep(a){resources.add(a);return a;}
  function mat(key,color,extra={}){return mats[key]??=keep(new T.MeshLambertMaterial({color,...extra}));}
  const boxGeo=keep(new T.BoxGeometry(1,1,1)),coneGeo=keep(new T.ConeGeometry(1,1,5)),sphereGeo=keep(new T.IcosahedronGeometry(1,0)),planeGeo=keep(new T.PlaneGeometry(1,1)),cylinderGeo=keep(new T.CylinderGeometry(1,1,1,8));
  function mesh(geo,material,parent=scene){const m=new T.Mesh(geo,material);parent.add(m);return m;}
  function box(parent,at,size,material){const m=mesh(boxGeo,material,parent);m.position.set(...at);m.scale.set(...size);return m;}
  const actorCanvas=document.createElement('canvas');actorCanvas.width=actorCanvas.height=96;
  function texture(c){const tx=keep(new T.CanvasTexture(c));tx.magFilter=tx.minFilter=T.NearestFilter;tx.generateMipmaps=false;tx.colorSpace=T.SRGBColorSpace;return tx;}
  function billboard(c,size){const tx=texture(c),material=keep(new T.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.12,depthWrite:true,side:T.DoubleSide}));const m=mesh(planeGeo,material);m.scale.set(size,size,1);return{m,tx,c,g:c.getContext('2d'),key:''};}
  const actor=billboard(actorCanvas,2.8),enemyCanvas=document.createElement('canvas');enemyCanvas.width=enemyCanvas.height=96;const enemy=billboard(enemyCanvas,2.8);
  const petCanvas=document.createElement('canvas');petCanvas.width=petCanvas.height=64;const companion=billboard(petCanvas,1.8);
  const packCanvas=document.createElement('canvas');packCanvas.width=packCanvas.height=64;const pack=billboard(packCanvas,1.7);
  const shadowMat=keep(new T.MeshBasicMaterial({color:'#122e32',transparent:true,opacity:.25,depthWrite:false}));
  function shadow(){const m=mesh(keep(new T.CircleGeometry(1,12)),shadowMat);m.rotation.x=-Math.PI/2;m.scale.set(.34,.16,1);return m;}
  const actorShadow=shadow(),enemyShadow=shadow(),packShadow=shadow();
  const weaponLight=new T.PointLight('#aeddd4',.65,2.4,2);scene.add(weaponLight);
  const rewardCanvas=document.createElement('canvas');rewardCanvas.width=rewardCanvas.height=64;const reward=billboard(rewardCanvas,1.5);
  function setBillboard(obj,p,footY=80,pixels=96){obj.m.quaternion.copy(camera.quaternion);const h=obj.m.scale.y;const offset=new T.Vector3(0,(footY/pixels-.5)*h,0).applyQuaternion(camera.quaternion);obj.m.position.set(p.x+offset.x,p.y+offset.y,p.z+offset.z);}
  function putShadow(m,p,scale=1){m.position.set(p.x,p.y+.012,p.z);m.scale.set(.34*scale,.16*scale,1);}
  function refresh(obj,key,paint){if(obj.key===key)return;obj.g.clearRect(0,0,obj.c.width,obj.c.height);paint(obj.g);obj.tx.needsUpdate=true;obj.key=key;}
  function surfaceTexture(kind){const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.fillStyle=kind==='road'?'#e4dfc9':'#c0c6a6';g.fillRect(0,0,32,32);for(let i=0;i<90;i++){const x=Math.floor(L.hash(kind+'x'+i)*32),y=Math.floor(L.hash(kind+'y'+i)*32);g.fillStyle=kind==='road'?(i%3?'#c5baa0':'#f4ead0'):(i%3?'#a3b08b':'#d6d7ad');g.fillRect(x,y,i%4===0?2:1,1);}const tx=texture(c);tx.wrapS=tx.wrapT=T.RepeatWrapping;return tx;}
  const groundTexture=surfaceTexture('grass'),roadTexture=surfaceTexture('road');
  const skyCanvas=document.createElement('canvas');skyCanvas.width=1;skyCanvas.height=128;const skyTex=texture(skyCanvas);scene.background=skyTex;
  const starPositions=new Float32Array(60*3);for(let i=0;i<60;i++){starPositions[i*3]=L.hash('starx'+i)*70-35;starPositions[i*3+1]=-1+L.hash('stary'+i)*1.5;starPositions[i*3+2]=-8-L.hash('starz'+i)*3;}
  const starGeo=keep(new T.BufferGeometry());starGeo.setAttribute('position',new T.BufferAttribute(starPositions,3));const stars=new T.Points(starGeo,keep(new T.PointsMaterial({color:'#eadfbe',size:.045,transparent:true,opacity:.7})));scene.add(stars);
  const moon=mesh(keep(new T.SphereGeometry(.36,8,6)),keep(new T.MeshBasicMaterial({color:'#ece2bd'})));
  const mountains=new T.InstancedMesh(coneGeo,mat('mountains','#6d8a8b'),18);scene.add(mountains);
  const dummy=new T.Object3D();for(let i=0;i<18;i++){dummy.position.set((i-9)*5,-2.3,-9-L.hash('mz'+i)*3);dummy.scale.set(3+L.hash('mw'+i)*4,2+L.hash('mh'+i)*2,2);dummy.updateMatrix();mountains.setMatrixAt(i,dummy.matrix);}mountains.instanceMatrix.needsUpdate=true;
  const cloudCanvas=document.createElement('canvas');cloudCanvas.width=64;cloudCanvas.height=16;const cq=cloudCanvas.getContext('2d');cq.fillStyle='#bdcdbd';cq.fillRect(3,9,58,5);cq.fillStyle='#e4e2c9';cq.fillRect(8,5,46,6);cq.fillRect(17,2,22,5);cq.fillRect(35,4,14,5);const cloudTexture=texture(cloudCanvas);
  const clouds=new T.InstancedMesh(planeGeo,keep(new T.MeshBasicMaterial({map:cloudTexture,transparent:true,alphaTest:.3,depthWrite:false,side:T.DoubleSide})),14);scene.add(clouds);for(let i=0;i<14;i++){dummy.position.set(i*5-35,-.6+L.hash('cloud'+i)*.5,-8-L.hash('cz'+i)*2);dummy.scale.set(2+L.hash('cw'+i)*3,.7,1);dummy.rotation.x=-.36;dummy.updateMatrix();clouds.setMatrixAt(i,dummy.matrix);}clouds.instanceMatrix.needsUpdate=true;
  const water=mesh(planeGeo,mat('water','#6f9eab',{transparent:true,opacity:.8,side:T.DoubleSide}));water.rotation.x=-Math.PI/2;water.scale.set(80,2.4,1);
  const waterLines=new T.InstancedMesh(boxGeo,mat('ripples','#bad2c6'),24);scene.add(waterLines);
  const camp=new T.Group();scene.add(camp);const tentGroup=new T.Group();camp.add(tentGroup);
  const tentMat=mat('tent','#b78c5b',{side:T.DoubleSide}),tentDark=mat('tentdark','#665d48'),woodMat=mat('wood','#665741'),rimMat=mat('stones','#a6a88d'),metalMat=mat('metal','#405660');
  const tentGeometry=keep(new T.BufferGeometry());tentGeometry.setAttribute('position',new T.Float32BufferAttribute([-.8,0,-.55, 0,1.15,-.55, -.8,0,.55, 0,1.15,-.55,0,1.15,.55,-.8,0,.55, 0,1.15,-.55,.8,0,-.55,0,1.15,.55, .8,0,-.55,.8,0,.55,0,1.15,.55, -.8,0,-.55,.8,0,-.55,0,1.15,-.55],3));tentGeometry.computeVertexNormals();const tent=mesh(tentGeometry,tentMat,tentGroup);
  const bed=box(tentGroup,[0,.055,0],[1.05,.1,.7],mat('bed','#648f88'));
  box(tentGroup,[0,.13,-.32],[.38,.14,.15],mat('pillow','#e0d2af'));
  const pole=box(tentGroup,[0,.55,-.55],[.035,1.1,.035],woodMat);
  const fireGroup=new T.Group();camp.add(fireGroup);for(let i=0;i<8;i++){const a=i*Math.PI/4;box(fireGroup,[Math.cos(a)*.3,.07,Math.sin(a)*.3],[.15,.13,.12],rimMat);}
  box(fireGroup,[0,.09,0],[.5,.1,.14],woodMat).rotation.y=.4;
  const flame=mesh(coneGeo,keep(new T.MeshBasicMaterial({color:'#ffbf6f'})),fireGroup);flame.position.y=.28;flame.scale.set(.14,.48,.14);
  const coal=mesh(coneGeo,keep(new T.MeshBasicMaterial({color:'#f28755'})),fireGroup);coal.position.y=.23;coal.scale.set(.22,.31,.17);
  const fireLight=new T.PointLight('#ffb469',1.3,3,2);fireLight.position.y=.5;fireGroup.add(fireLight);
  const bench=new T.Group();camp.add(bench);box(bench,[.2,.34,0],[.9,.1,.38],woodMat);box(bench,[-.1,.17,0],[.08,.35,.3],woodMat);box(bench,[.5,.17,0],[.08,.35,.3],woodMat);
  const pot=mesh(cylinderGeo,metalMat,fireGroup);pot.scale.set(.16,.18,.16);pot.position.set(.28,.5,0);box(fireGroup,[.28,.75,0],[.04,.6,.04],woodMat);
  const garden=new T.Group();camp.add(garden);box(garden,[0,.06,0],[.9,.12,.6],mat('soil','#665449'));for(let i=0;i<4;i++){const m=mesh(coneGeo,mat('sprout','#9caf77'),garden);m.position.set(i*.2-.3,.21,0);m.scale.set(.08,.28,.08);}
  const dock=new T.Group();camp.add(dock);for(let i=0;i<6;i++)box(dock,[i*.16,.04,0],[.14,.08,.6],woodMat);
  function campPosition(m,point,anchor,seed){const p=L.campPoint(anchor,point,seed);m.position.set(p.x,p.y,p.z);return p;}
  function terrainChunk(index,seed){
   const group=new T.Group(),start=index*L.CHUNK;scene.add(group);
   const pos=[],colors=[],road=[];const col=new T.Color();
   function vertex(x,z){pos.push(x,L.ground(x,z,seed),z);const noise=L.hash(seed+':soil:'+Math.floor(x*2)+':'+Math.floor(z*2));col.set('#ffffff').multiplyScalar(.94+noise*.09);colors.push(col.r,col.g,col.b);}
   for(let i=0;i<16;i++)for(let j=0;j<7;j++){const x=start+i*.5,z=j*2-6;vertex(x,z);vertex(x+.5,z+2);vertex(x+.5,z);vertex(x,z);vertex(x,z+2);vertex(x+.5,z+2);}
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(pos.flatMap((n,i)=>i%3===0?[n*.6,pos[i+2]*.6]:[]),2));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();mesh(geo,mat('ground','#6e8765',{vertexColors:true,map:groundTexture}),group);
   function rv(x,side){const p=L.path(x,seed),z=p.z+side*(.65+.05*Math.sin(x));road.push(x,L.ground(x,z,seed)+.025,z);}
   for(let i=0;i<32;i++){const x=start+i*.25;rv(x,-1);rv(x+.25,1);rv(x+.25,-1);rv(x,-1);rv(x,1);rv(x+.25,1);}
   const roadGeo=new T.BufferGeometry();roadGeo.setAttribute('position',new T.Float32BufferAttribute(road,3));roadGeo.setAttribute('uv',new T.Float32BufferAttribute(road.flatMap((n,i)=>i%3===0?[n,road[i+2]]:[]),2));roadGeo.computeVertexNormals();mesh(roadGeo,mat('road','#b7aa7f',{map:roadTexture}),group);
   const trunk=new T.InstancedMesh(boxGeo,woodMat,6),leaves=new T.InstancedMesh(sphereGeo,mat('leaves','#294f44'),12),stones=new T.InstancedMesh(boxGeo,mat('ruins','#7b8c81'),6);group.add(trunk,leaves,stones);
   for(let i=0;i<6;i++){
    const x=start+.4+L.hash(seed+index+'tx'+i)*7,z=-(2.3+L.hash(seed+index+'tz'+i)*2.5),y=L.ground(x,z,seed),h=.9+L.hash(seed+index+'th'+i)*1.6;
    dummy.position.set(x,y+h*.4,z);dummy.scale.set(.14,h*.8,.13);dummy.rotation.set(0,0,0);dummy.updateMatrix();trunk.setMatrixAt(i,dummy.matrix);
    for(let k=0;k<2;k++){dummy.position.set(x+k*.12,y+h*(.75+k*.27),z);dummy.scale.set(.65-k*.13,.65-k*.12,.52);dummy.rotation.y=L.hash(seed+i)*2;dummy.updateMatrix();leaves.setMatrixAt(i*2+k,dummy.matrix);}
    const sx=start+L.hash(seed+index+'sx'+i)*8,sz=1.8+L.hash(seed+index+'sz'+i)*3;dummy.position.set(sx,L.ground(sx,sz,seed)+.13,sz);dummy.scale.set(.22+L.hash(seed+i)*.25,.18,.22);dummy.rotation.y=i;dummy.updateMatrix();stones.setMatrixAt(i,dummy.matrix);
   }
   trunk.instanceMatrix.needsUpdate=leaves.instanceMatrix.needsUpdate=stones.instanceMatrix.needsUpdate=true;
   const ruins=new T.InstancedMesh(boxGeo,mat('arch','#8f9c8f'),8);group.add(ruins);const ax=start+3,az=-2.4,ay=L.ground(ax,az,seed),visible=L.hash(seed+index+'arch')>.48;
   for(let i=0;i<8;i++){dummy.rotation.set(0,.1,0);dummy.position.set(ax+(i%2?1:-1)*.54,ay+.2+Math.floor(i/2)*.35,az);dummy.scale.set(visible?.27:0,.32,.3);if(i>=6){dummy.position.x=ax+(i%2?1:-1)*.2;dummy.position.y=ay+1.32;dummy.scale.set(visible?.48:0,.23,.3);}dummy.updateMatrix();ruins.setMatrixAt(i,dummy.matrix);}ruins.instanceMatrix.needsUpdate=true;

   const grass=new T.InstancedMesh(coneGeo,mat('grass','#a0ad78'),36),flowers=new T.InstancedMesh(boxGeo,mat('flowers','#e1be85'),12);group.add(grass,flowers);
   for(let i=0;i<36;i++){const x=start+L.hash(seed+index+'gx'+i)*8,p=L.path(x,seed),z=p.z+(i%2?-1:1)*(1+L.hash(seed+index+'gz'+i)*2.7);dummy.position.set(x,L.ground(x,z,seed)+.075,z);dummy.scale.set(.035,.16,.04);dummy.rotation.set(0,i,0);dummy.updateMatrix();grass.setMatrixAt(i,dummy.matrix);if(i<12){dummy.position.y+=.08;dummy.scale.set(.065,.035,.045);dummy.updateMatrix();flowers.setMatrixAt(i,dummy.matrix);}}
   grass.instanceMatrix.needsUpdate=flowers.instanceMatrix.needsUpdate=true;
   return {group,geo,roadGeo,dispose(){scene.remove(group);geo.dispose();roadGeo.dispose();trunk.dispose();leaves.dispose();stones.dispose();grass.dispose();flowers.dispose();ruins.dispose();}};
  }
  let paletteSignature='',gearSignature='',actionClock=0,nightMix=0,walkDistance=0,previousFoot=null,closeView=false;
  function palette(v,d){const hour=((v.worldTime||0)/3600)%24,night=hour<6||hour>19,biome=v.stage?.biome||'meadow',p=palettes[biome]||palettes.meadow;nightMix=night?1:0;
   const sig=biome+night;if(sig!==paletteSignature){paletteSignature=sig;const q=skyCanvas.getContext('2d'),gradient=q.createLinearGradient(0,0,0,128);gradient.addColorStop(0,night?'#14253a':p[0]);gradient.addColorStop(1,night?'#58616a':'#e3ddbf');q.fillStyle=gradient;q.fillRect(0,0,1,128);skyTex.needsUpdate=true;}
   const lerp=.035;for(const [key,color]of [['ground',p[1]],['road',p[2]],['leaves',p[3]],['mountains',p[0]]])if(mats[key])mats[key].color.lerp(new T.Color(color).multiplyScalar(night?.63:1),lerp);
   scene.fog.color.lerp(new T.Color(night?'#273d51':p[0]),lerp);ambient.intensity=night?1.2:1.5;sunlight.intensity=night?.5:1.6;stars.visible=night;stars.position.x=d;moon.position.set(d+5,-.4,-10);moon.visible=night;clouds.visible=!night;clouds.position.x=d+(v.s.reducedMotion?0:Math.sin(v.time*.008)*2);const band=Math.floor(d/6);if(band!==farBand){farBand=band;for(let i=0;i<18;i++){const n=band+i-9;dummy.position.set(n*6,-2.3,-9-L.hash('mz'+n)*3);dummy.scale.set(3+L.hash('mw'+n)*4,2+L.hash('mh'+n)*2,2);dummy.rotation.set(0,0,0);dummy.updateMatrix();mountains.setMatrixAt(i,dummy.matrix);}mountains.instanceMatrix.needsUpdate=true;}
   water.visible=waterLines.visible=['river','neon'].includes(biome)||!!v.s.campSite?.water&&v.mode==='camp';water.position.set(d,L.ground(d,-4.8,v.seed)+.035,-4.8);
   for(let i=0;i<24;i++){dummy.position.set(d+(i%8)*2-7,water.position.y+.012,-4.1-Math.floor(i/8)*.6);dummy.scale.set(.5+(Math.sin(v.time+i)+1)*.2,.008,.03);dummy.rotation.set(0,0,0);dummy.updateMatrix();waterLines.setMatrixAt(i,dummy.matrix);}waterLines.instanceMatrix.needsUpdate=true;
  }
  function render(v){if(disposed||lost)return;const start=performance.now(),stamp=start;if(lastRenderStamp){intervals.push(stamp-lastRenderStamp);if(intervals.length>1800)intervals.shift();}lastRenderStamp=stamp;frameCount++;
   const r=v.run||{cursor:v.s.routeStep||0,state:v.mode==='camp'?'camp':'travel',timer:v.s.timer||0,seed:v.seed||'preview'},p=L.progress(r),seed=v.seed||r.seed||'road',s=v.s,time=v.time||0;
   if(seed!==lastSeed){for(const ch of chunks.values())ch.dispose();chunks.clear();lastSeed=seed;lastDistance=p.distance;cameraX=p.distance;previousFoot=null;walkDistance=0;}
   const dt=Math.max(.001,Math.min(.1,(start-(lastVisualStamp||start-33))/1000));lastVisualStamp=start;lastTime=time;
   const distance=p.distance;lastDistance=lastDistance==null?distance:lastDistance+(distance-lastDistance)*Math.min(1,dt*18||1);
   const at=L.path(lastDistance,seed),camping=v.mode==='camp'||v.mode==='home'||r.state==='packing',goal=camping?1:0;
   campBlend+=(goal-campBlend)*Math.min(1,dt*2.8||1);
   const index=Math.floor(distance/L.CHUNK);for(let i=index-2;i<=index+2;i++)if(!chunks.has(i))chunks.set(i,terrainChunk(i,seed));for(const [i,ch]of chunks)if(Math.abs(i-index)>2){ch.dispose();chunks.delete(i);}
   const targetX=at.x+1.05+campBlend*.65;cameraX+=(targetX-cameraX)*Math.min(1,dt*8||1);const look=new T.Vector3(cameraX,at.y+1.65,at.z);
   const span=5-campBlend*.65-(closeView?.45:0),aspect=(canvas.width||460)/(canvas.height||180);camera.left=-span*aspect/2;camera.right=span*aspect/2;camera.top=span/2;camera.bottom=-span/2;camera.position.set(look.x+3.7,look.y+5.6,look.z+14);camera.lookAt(look);camera.updateProjectionMatrix();
   palette(v,distance);
   const task=s.campTask,objects=root.AcreCampLayout.objects;
   const action=camping?(s.campAction||'rest'):r.pending?(['battle','pursuit'].includes(r.pending.kind)?(s.blockUntil>time?'block':time-(s.attackAt||-10)<.28?'attack':(s.timer||0)>.85?'ready':'guard'):r.pending.kind==='gather'?'tend':'rest'):r.state==='travel'&&p.legProgress<.999?'walk':'rest';
   const targetFoot=camping?L.campPoint(distance,task?[task.x,task.y]:[92,156],seed):at;
   const actorPos=camping&&task?.phase==='move'&&previousFoot?{x:previousFoot.x+(targetFoot.x-previousFoot.x)*Math.min(1,dt*18),y:previousFoot.y+(targetFoot.y-previousFoot.y)*Math.min(1,dt*18),z:previousFoot.z+(targetFoot.z-previousFoot.z)*Math.min(1,dt*18)}:targetFoot;
   const walk=action.startsWith('walk'),pose=action==='walkLeft'?'walk':action==='guard'?'rest':action;
   if(previousFoot&&walk)walkDistance+=Math.hypot(actorPos.x-previousFoot.x,actorPos.z-previousFoot.z);previousFoot={...actorPos};
   actionClock=walk?walkDistance*2.4:camping?root.AcreCamp.animationTime(task,time):pose==='attack'?time-(s.attackAt||0):time;
   const worn=!camping||task?.phase==='arrive'&&task.elapsed<1.4||r.state==='packing'&&task?.phase==='work'&&(s.timer||0)>2.6;
   gearSignature=JSON.stringify([s.appearance,v.gear,v.item]);const poseIndex=root.AcreActor.frame(pose,actionClock),key=gearSignature+pose+poseIndex+worn;
   refresh(actor,key,g=>{g.save();if(action==='walkLeft'){g.translate(96,0);g.scale(-1,1);}root.AcreActor.draw(g,48,80,s.appearance||{},v.item||{},pose,actionClock,v.gear||{},{packMode:worn?'worn':'placed',hideStowed:true,quilt:s.campKit?.quilt});g.restore();});
   setBillboard(actor,actorPos);putShadow(actorShadow,actorPos);
   enemy.m.visible=enemyShadow.visible=!!r.pending&&s.phase==='battle';if(enemy.m.visible){const epos=L.path(distance+1.65,seed);const ek=JSON.stringify([r.pending.name,Math.floor(time*6),Math.round(s.enemy||0),v.flash>0]);refresh(enemy,ek,g=>{root.AcreRenderer.enemy(g,48,80,root.AcreRenderer.family(r.pending),time,v.flash>0,(s.timer||0)>.85?'windup':time-(s.attackAt||0)<.2?'strike':'idle');g.fillStyle='#1c3039';g.fillRect(27,24,42,4);g.fillStyle='#d0a07c';g.fillRect(28,25,40*Math.max(0,(s.enemy||0)/(s.enemyMax||1)),2);});setBillboard(enemy,epos);putShadow(enemyShadow,epos,1.2);}
   camp.visible=camping;pack.m.visible=packShadow.visible=camping&&!worn;companion.m.visible=true;
   if(camping){
    campPosition(tentGroup,objects.shelter.center,distance,seed);campPosition(fireGroup,objects.hearth.center,distance,seed);campPosition(bench,objects.bench,distance,seed);campPosition(garden,objects.garden,distance,seed);campPosition(dock,root.AcreCampLayout.point('fish'),distance,seed);
    const progress=task?.phase==='arrive'?Math.min(1,task.elapsed/3.2):r.state==='packing'&&task?.phase==='work'?Math.max(.03,1-(s.timer||0)/4):1;tentGroup.scale.set(1,Math.max(.04,progress),1);
    // The established camp provides shelter; bedding remains dependent on owned kit.
    bed.visible=!!s.campKit?.tools.includes('bedroll');tent.material.opacity=1;tent.material.transparent=false;
    if(pose==='sleep'){tent.material.opacity=.38;tent.material.transparent=true;tent.material.depthWrite=false;}else tent.material.depthWrite=true;
    fireGroup.visible=!!s.campKit?.tools.includes('flint');pot.visible=!!s.campKit?.tools.includes('pot');garden.visible=s.campSite?.kind!=='shelter'&&(s.plots?.length||0)>0;dock.visible=!!s.campSite?.water;
    flame.scale.y=.43+(s.reducedMotion?0:Math.sin(time*10)*.05);coal.scale.y=.3+(s.reducedMotion?0:Math.sin(time*7)*.03);fireLight.intensity=nightMix?1.7:1;
    const pp=L.campPoint(distance,objects.pack,seed);refresh(pack,gearSignature,g=>root.AcreRenderer.pack(g,32,30,v.gear||{}));setBillboard(pack,pp,50,64);putShadow(packShadow,pp,.8);
   }
   const petAt=camping?L.campPoint(distance,[170,160],seed):L.path(lastDistance-.75,seed);petAt.z+=.3;
   refresh(companion,JSON.stringify([v.pet,Math.floor(time*4)]),g=>root.AcreRenderer.pet(g,32,50,v.pet||{},time));setBillboard(companion,petAt,50,64);
   if(s.phase==='battle'&&v.flash>0)actor.m.material.color.set('#fff4c8');else actor.m.material.color.set('#ffffff');
   weaponLight.visible=!!v.item?.light&&!camping;weaponLight.position.set(actorPos.x+.4,actorPos.y+1.1,actorPos.z+.2);weaponLight.color.set(v.item?.light?.color||'#aeddd4');
   reward.m.visible=!!v.reward;if(v.reward){refresh(reward,JSON.stringify(v.reward),g=>{if(v.reward.item)root.AcreRenderer.icon(g,v.reward.item);g.fillStyle=v.reward.color||'#e6d3a1';g.font='8px monospace';g.fillText('+'+(v.reward.item?'GEAR':'XP'),12,56);});const rp={x:actorPos.x+.8,y:actorPos.y+.8,z:actorPos.z};setBillboard(reward,rp,50,64);}
   renderer.render(scene,camera);costs.push(performance.now()-start);if(costs.length>1800)costs.shift();
  }
  const notice=document.createElement('div');notice.textContent='Graphics recovering · progress safe';notice.style.cssText='position:absolute;top:28px;left:8px;padding:5px;background:#192f39;color:#edddb9;font:11px system-ui;pointer-events:none;z-index:3';notice.hidden=true;canvas.parentElement?.append(notice);
  let observer=null;
  function resize(w,h){if(disposed)return;w=Math.max(1,Math.round(w||460));h=Math.max(1,Math.round(h||180));if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false);}
  resize(460,180);if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(entries=>{const r=entries[0].contentRect;resize(r.width,r.height);});observer.observe(canvas);}
  function onLost(e){e.preventDefault();lost=true;notice.hidden=false;canvas.setAttribute('aria-label','Graphics interrupted; game progress continues safely');}
  function onRestored(){lost=false;notice.hidden=true;actor.key=enemy.key=pack.key=companion.key='';lastRenderStamp=0;}
  canvas.addEventListener('webglcontextlost',onLost);canvas.addEventListener('webglcontextrestored',onRestored);
  const percentile=(a,p)=>a.length?a.slice().sort((a,b)=>a-b)[Math.floor((a.length-1)*p)]:0;
  return {render,resize,metrics:()=>({backend:'Three.js r180 WebGL2',frames:frameCount,intervalP50:percentile(intervals,.5),intervalP95:percentile(intervals,.95),missedFrameShare:intervals.length?intervals.filter(n=>n>50).length/intervals.length:0,cpuP95:percentile(costs,.95),chunks:chunks.size,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,textures:renderer.info.memory.textures,geometries:renderer.info.memory.geometries,lost}),inspect:()=>({distance:lastDistance,camera:camera.position.toArray(),camp:camp.visible,actor:actor.m.position.toArray(),pack:pack.m.position.toArray(),fire:fireGroup.position.toArray(),tent:tentGroup.position.toArray(),seed:lastSeed}),context:()=>renderer.getContext(),toggleClose(){closeView=!closeView;return closeView;},dispose(){disposed=true;notice.remove();observer?.disconnect();canvas.removeEventListener('webglcontextlost',onLost);canvas.removeEventListener('webglcontextrestored',onRestored);for(const ch of chunks.values())ch.dispose();for(const resource of resources)resource.dispose();renderer.dispose();}};
 }
 root.AcreWorldView={create};
})(globalThis);
