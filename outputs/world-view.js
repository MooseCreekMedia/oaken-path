/* A single GPU view of the existing simulation. Locally bundled Three.js r180. */
(function(root){
 'use strict';
 const T=root.AcreThree,L=root.AcreWorldLayout,D=L.diorama;
 const palettes={meadow:['#b4cbc5','#8db477','#b7aa7f','#37664d'],goldwood:['#d0c8ab','#89905c','#c8ba80','#606a40'],river:['#b0cbc8','#6c8f79','#c4b590','#355e57'],alpine:['#b6cbd2','#78919a','#b3b3a0','#344f60'],snow:['#c1d3de','#a6b8bd','#d9d5bd','#50667b'],cavern:['#1b293d','#364d50','#7f8271','#20343d'],neon:['#202d47','#3f6267','#667078','#26334d'],city:['#a5bcc1','#71857d','#afa98b','#3b5964'],ruins:['#a7b9b6','#7d8b73','#b9ac83','#405a55']};
 function create(canvas){
  let renderer;
  try{renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'low-power',preserveDrawingBuffer:false});}catch(e){console.warn('Miniature renderer unavailable; preserved Canvas view',e);return null;}
  renderer.setPixelRatio(1);renderer.outputColorSpace=T.SRGBColorSpace;
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-6.4,6.4,2.5,-2.5,.1,160);
  scene.fog=new T.Fog('#253b48',38,70);
  const ambient=new T.HemisphereLight('#e3e6ce','#758392',2.1),sunlight=new T.DirectionalLight('#ffe4b2',2.1);sunlight.position.set(-8,16,9);scene.add(ambient,sunlight);
  const resources=new Set(),chunks=new Map(),mats={};const cameraFocus=new T.Vector3(0,0,0);let foot=null,packFoot=null,viewMode='watch',viewSpan=D.views.watch;const controls=root.AcreDioramaCamera.create();let disposed=false,lost=false,lastSeed=null,lastBiome=null,lastDistance=null,cameraX=null,campBlend=0,lastTime=0,lastVisualStamp=0,lastRenderStamp=0,farBand=null;
  const intervals=[],costs=[];let frameCount=0,lastEnemyHP=null,hitNumber=0,hitAt=-10;
  function keep(a){resources.add(a);return a;}
  function mat(key,color,extra={}){return mats[key]??=keep(new T.MeshLambertMaterial({color,...extra}));}
  const boxGeo=keep(new T.BoxGeometry(1,1,1)),coneGeo=keep(new T.ConeGeometry(1,1,5)),sphereGeo=keep(new T.IcosahedronGeometry(1,0)),planeGeo=keep(new T.PlaneGeometry(1,1)),cylinderGeo=keep(new T.CylinderGeometry(1,1,1,8));
  function mesh(geo,material,parent=scene){const m=new T.Mesh(geo,material);parent.add(m);return m;}
  function box(parent,at,size,material){const m=mesh(boxGeo,material,parent);m.position.set(...at);m.scale.set(...size);return m;}
  const actorCanvas=document.createElement('canvas');actorCanvas.width=actorCanvas.height=96;
  function texture(c){const tx=keep(new T.CanvasTexture(c));tx.magFilter=tx.minFilter=T.NearestFilter;tx.generateMipmaps=false;tx.colorSpace=T.SRGBColorSpace;return tx;}
  function billboard(c,size){const tx=texture(c),material=keep(new T.MeshBasicMaterial({map:tx,transparent:true,alphaTest:.12,depthWrite:true,side:T.DoubleSide}));const m=mesh(planeGeo,material);m.scale.set(size,size,1);return{m,tx,c,g:c.getContext('2d'),key:''};}
  const actor=billboard(actorCanvas,2.4),enemyCanvas=document.createElement('canvas');enemyCanvas.width=enemyCanvas.height=96;const enemy=billboard(enemyCanvas,2.4);
  const petCanvas=document.createElement('canvas');petCanvas.width=petCanvas.height=64;const companion=billboard(petCanvas,1.8);
  const packCanvas=document.createElement('canvas');packCanvas.width=packCanvas.height=64;const pack=billboard(packCanvas,1.7);
  const shadowMat=keep(new T.MeshBasicMaterial({color:'#122e32',transparent:true,opacity:.25,depthWrite:false}));
  function shadow(){const m=mesh(keep(new T.CircleGeometry(1,12)),shadowMat);m.rotation.x=-Math.PI/2;m.scale.set(.34,.16,1);return m;}
  // Pixel equipment painter extruded into one instanced, lit voxel silhouette.
  // Each pose still comes from the existing actor/gear sources; no new actor state.
  const actorVoxels=new T.InstancedMesh(boxGeo,keep(new T.MeshLambertMaterial({color:'#ffffff'})),96*96);actorVoxels.instanceMatrix.setUsage(T.DynamicDrawUsage);actorVoxels.frustumCulled=false;scene.add(actorVoxels);let voxelKey='';
  function voxelize(){if(voxelKey===actor.key)return;voxelKey=actor.key;const data=actor.g.getImageData(0,0,96,96).data,color=new T.Color();let n=0;for(let y=0;y<96;y++)for(let x=0;x<96;x++){const i=(y*96+x)*4;if(data[i+3]<128)continue;dummy.position.set((x-47.5)*.025,(47.5-y)*.025,0);dummy.rotation.set(0,0,0);dummy.scale.set(.025,.025,.105);dummy.updateMatrix();actorVoxels.setMatrixAt(n,dummy.matrix);color.setRGB(data[i]/255,data[i+1]/255,data[i+2]/255,T.SRGBColorSpace);actorVoxels.setColorAt(n++,color);}actorVoxels.count=n;actorVoxels.instanceMatrix.needsUpdate=true;if(actorVoxels.instanceColor)actorVoxels.instanceColor.needsUpdate=true;}
  const actorShadow=shadow(),enemyShadow=shadow(),packShadow=shadow();
  const weaponLight=new T.PointLight('#aeddd4',.65,2.4,2);scene.add(weaponLight);
  const rewardCanvas=document.createElement('canvas');rewardCanvas.width=rewardCanvas.height=64;const reward=billboard(rewardCanvas,1.5);
  function setBillboard(obj,p,footY=80,pixels=96){obj.m.quaternion.copy(camera.quaternion);const h=obj.m.scale.y;const offset=new T.Vector3(0,(footY/pixels-.5)*h,0).applyQuaternion(camera.quaternion);obj.m.position.set(p.x+offset.x,p.y+offset.y,p.z+offset.z);}
  function putShadow(m,p,scale=1){m.position.set(p.x,p.y+.012,p.z);m.scale.set(.34*scale,.16*scale,1);}
  function refresh(obj,key,paint){if(obj.key===key)return;obj.g.clearRect(0,0,obj.c.width,obj.c.height);paint(obj.g);obj.tx.needsUpdate=true;obj.key=key;}
  function surfaceTexture(kind){const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.fillStyle=kind==='road'?'#e4dfc9':'#c0c6a6';g.fillRect(0,0,32,32);for(let i=0;i<90;i++){const x=Math.floor(L.hash(kind+'x'+i)*32),y=Math.floor(L.hash(kind+'y'+i)*32);g.fillStyle=kind==='road'?(i%3?'#c5baa0':'#f4ead0'):(i%3?'#a3b08b':'#d6d7ad');g.fillRect(x,y,i%4===0?2:1,1);}const tx=texture(c);tx.wrapS=tx.wrapT=T.RepeatWrapping;return tx;}
  const groundTexture=surfaceTexture('grass'),roadTexture=surfaceTexture('road');
  const art=root.AcreDioramaArt.create({T,L,D,keep,mat,box,mesh,boxGeo,sphereGeo,cylinderGeo,texture});
  const skyCanvas=document.createElement('canvas');skyCanvas.width=1;skyCanvas.height=128;const skyTex=texture(skyCanvas);scene.background=skyTex;
  const starPositions=new Float32Array(60*3);for(let i=0;i<60;i++){starPositions[i*3]=L.hash('starx'+i)*70-35;starPositions[i*3+1]=-1+L.hash('stary'+i)*1.5;starPositions[i*3+2]=-8-L.hash('starz'+i)*3;}
  const starGeo=keep(new T.BufferGeometry());starGeo.setAttribute('position',new T.BufferAttribute(starPositions,3));const stars=new T.Points(starGeo,keep(new T.PointsMaterial({color:'#eadfbe',size:.045,transparent:true,opacity:.7})));scene.add(stars);
  const moon=mesh(keep(new T.SphereGeometry(.36,8,6)),keep(new T.MeshBasicMaterial({color:'#ece2bd'})));
  const mountains=new T.InstancedMesh(coneGeo,mat('mountains','#6d8a8b'),18);scene.add(mountains);
  const dummy=new T.Object3D();for(let i=0;i<18;i++){dummy.position.set((i-9)*5,-2.3,-9-L.hash('mz'+i)*3);dummy.scale.set(3+L.hash('mw'+i)*4,2+L.hash('mh'+i)*2,2);dummy.updateMatrix();mountains.setMatrixAt(i,dummy.matrix);}mountains.instanceMatrix.needsUpdate=true;
  const cloudCanvas=document.createElement('canvas');cloudCanvas.width=64;cloudCanvas.height=16;const cq=cloudCanvas.getContext('2d');cq.fillStyle='#bdcdbd';cq.fillRect(3,9,58,5);cq.fillStyle='#e4e2c9';cq.fillRect(8,5,46,6);cq.fillRect(17,2,22,5);cq.fillRect(35,4,14,5);const cloudTexture=texture(cloudCanvas);
  const clouds=new T.InstancedMesh(planeGeo,keep(new T.MeshBasicMaterial({map:cloudTexture,transparent:true,alphaTest:.3,depthWrite:false,side:T.DoubleSide})),14);scene.add(clouds);for(let i=0;i<14;i++){dummy.position.set(i*5-35,-.6+L.hash('cloud'+i)*.5,-8-L.hash('cz'+i)*2);dummy.scale.set(2+L.hash('cw'+i)*3,.7,1);dummy.rotation.x=-.36;dummy.updateMatrix();clouds.setMatrixAt(i,dummy.matrix);}clouds.instanceMatrix.needsUpdate=true;
  mountains.visible=false;
  const water=mesh(keep(new T.CircleGeometry(1,24)),mat('water','#6f9eab',{transparent:true,opacity:.8,side:T.DoubleSide}));water.rotation.x=-Math.PI/2;water.scale.set(1.25,.72,1);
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

  // Shelter identity: canvas A-frame, physical porch beams and small glass awning.
  const glass=mat('glass','#a0d6d3',{transparent:true,opacity:.32,depthWrite:false,side:T.DoubleSide});
  box(tentGroup,[0,.1,.75],[1.7,.12,.48],woodMat);
  for(const x of [-.72,.72]){box(tentGroup,[x,.48,.9],[.045,.8,.045],woodMat);box(tentGroup,[x,.88,.73],[.045,.04,.5],woodMat);}
  const awning=box(tentGroup,[0,.9,.75],[1.55,.035,.55],glass);awning.rotation.x=.18;
  for(let i=0;i<3;i++)box(tentGroup,[-.5+i*.5,.94,.75],[.025,.025,.54],woodMat);
  const lantern=mesh(sphereGeo,keep(new T.MeshBasicMaterial({color:'#f4c77d'})),tentGroup);lantern.position.set(.63,.58,.94);lantern.scale.set(.065,.095,.065);
  const cottage=art.shelter(tentGroup);tent.visible=false;
  const stool=new T.Group();camp.add(stool);box(stool,[0,.22,0],[.32,.08,.28],woodMat);for(const x of [-.11,.11])box(stool,[x,.1,0],[.05,.2,.2],woodMat);
  function campPosition(m,point,anchor,seed){const p=D.camp(point,seed);m.position.set(p.x,p.y,p.z);return p;}
  function terrainChunk(index,seed){
   // One sculpted island. Geometry, props, terrain contact and route use the same
   // seed/surface; no scrolling strip, clipping mask or second simulation.
   const group=new T.Group();scene.add(group);const geos=[];
   function surface(vertices,material,colors){const geo=new T.BufferGeometry();geos.push(geo);geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setAttribute('uv',new T.Float32BufferAttribute(vertices.flatMap((n,i)=>i%3===0?[n*.6,vertices[i+2]*.6]:[]),2));if(colors)geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();return mesh(geo,material,group);}
   const pos=[],colors=[],N=80,R=20,col=new T.Color();
   function top(r,i){const a=i/N*Math.PI*2,p=D.rim(a,seed,r/R);return[p.x,D.height(p.x,p.z,seed),p.z];}
   function tri(a,b,c){for(const v of [a,b,c]){pos.push(...v);const n=L.hash(seed+':top:'+v[0].toFixed(2)+':'+v[2].toFixed(2));col.set('#ffffff').multiplyScalar(.82+n*.24);colors.push(col.r,col.g,col.b);}}
   for(let r=0;r<R;r++)for(let i=0;i<N;i++){tri(top(r,i),top(r+1,i+1),top(r+1,i));if(r)tri(top(r,i),top(r,i+1),top(r+1,i+1));}
   surface(pos,mat('ground','#86a866',{vertexColors:true,map:groundTexture}),colors);
   const strata=[['sod','#4f754e',1,0],['soilside','#a17a53',.98,-.48],['rockside','#656c76',.88,-1.4],['deepstone','#53627d',.66,-3.1],['rootstone','#344964',.28,-4.3],['tipstone','#425574',0,-5.0]];
   for(let k=0;k<strata.length-1;k++){const v=[],co=[],a=strata[k],b=strata[k+1];function at(layer,i){const angle=i/N*Math.PI*2,p=D.rim(angle,seed,layer[2]),rim=D.rim(angle,seed);return[p.x,layer[3]+(k===0&&layer===a?D.height(rim.x,rim.z,seed):.2*Math.sin(angle*7+L.hash(seed)*5)),p.z];}
    for(let i=0;i<N;i++){const aa=at(a,i),ab=at(a,i+1),ba=at(b,i),bb=at(b,i+1);for(const t of [aa,ab,ba,ab,bb,ba]){v.push(...t);col.set('#ffffff').multiplyScalar(.78+L.hash(seed+k+':'+i)*.4);co.push(col.r,col.g,col.b);}}
    surface(v,mat(a[0],a[1],{vertexColors:true}),co);
   }
   // A continuous scenic trail winds across the very same surface.
   const road=[];function rv(a,side){const x=4.5*Math.sin(a),z=1.8*Math.cos(a)+.3,dx=4.5*Math.cos(a),dz=-1.8*Math.sin(a),len=Math.hypot(dx,dz);const px=x+dz/len*side*.28,pz=z-dx/len*side*.28;return[px,D.height(px,pz,seed)+.022,pz];}
   for(let i=0;i<160;i++){const a=i/160*Math.PI*2,b=(i+1)/160*Math.PI*2;road.push(...rv(a,-1),...rv(b,1),...rv(b,-1),...rv(a,-1),...rv(a,1),...rv(b,1));}
   for(let i=0;i<road.length;i+=9){const a=road.slice(i+3,i+6);road.splice(i+3,3,...road.slice(i+6,i+9));road.splice(i+6,3,...a);}
   surface(road,mat('road','#c3ae7f',{map:roadTexture}));
   const trunk=new T.InstancedMesh(cylinderGeo,woodMat,12),leaves=new T.InstancedMesh(sphereGeo,mat('leaves','#3b704e'),36),stones=new T.InstancedMesh(sphereGeo,mat('ruins','#8799a3'),30),grass=new T.InstancedMesh(coneGeo,mat('grass','#c3c87b'),150),flowers=new T.InstancedMesh(boxGeo,mat('flowers','#e4ba85'),32);group.add(trunk,leaves,stones,grass,flowers);
   // Two distinct groves: taller woodland on the hill and smaller shoreline trees.
   for(let i=0;i<12;i++){const right=i>=7,x=right?3.8+(i-7)*.43:-5.0+i*.6,z=-2.8+(i%3)*.48,y=D.height(x,z,seed),h=(right?1.05:1.55)+L.hash(seed+'th'+i)*.6;
    dummy.position.set(x,y+h*.36,z);dummy.scale.set(.1,h*.72,.1);dummy.rotation.set(0,0,0);dummy.updateMatrix();trunk.setMatrixAt(i,dummy.matrix);
    for(let k=0;k<3;k++){dummy.position.set(x+(k-1)*.22,y+h*(.65+k*.16),z+(k%2)*.13);dummy.scale.set(.5,.6,.48);dummy.rotation.y=i;dummy.updateMatrix();leaves.setMatrixAt(i*3+k,dummy.matrix);}
   }
   for(let i=0;i<30;i++){const a=i/30*Math.PI*2,p=D.rim(a,seed,.86),y=D.height(p.x,p.z,seed);dummy.position.set(p.x,y+.12,p.z);dummy.rotation.set(.2,i,.1);dummy.scale.set(.2+L.hash(seed+'rock'+i)*.25,.13+L.hash(seed+i)*.3,.23);dummy.updateMatrix();stones.setMatrixAt(i,dummy.matrix);}
   for(let i=0;i<150;i++){const a=L.hash(seed+'ga'+i)*Math.PI*2,p=D.rim(a,seed,.65+L.hash(seed+'gr'+i)*.3);dummy.position.set(p.x,D.height(p.x,p.z,seed)+.06,p.z);dummy.scale.set(.025,.12+L.hash(seed+'gh'+i)*.1,.025);dummy.rotation.set(0,i,0);dummy.updateMatrix();grass.setMatrixAt(i,dummy.matrix);if(i<32){dummy.position.y+=.12;dummy.scale.set(.06,.04,.045);dummy.updateMatrix();flowers.setMatrixAt(i,dummy.matrix);}}
   for(const m of [trunk,leaves,stones,grass,flowers])m.instanceMatrix.needsUpdate=true;
   const shore=new T.InstancedMesh(sphereGeo,rimMat,18);group.add(shore);for(let i=0;i<18;i++){const a=i/18*Math.PI*2,x=1.8+Math.cos(a)*1.28,z=-2.8+Math.sin(a)*.76;dummy.position.set(x,D.height(x,z,seed)+.08,z);dummy.scale.set(.12,.09,.1);dummy.rotation.set(0,i,0);dummy.updateMatrix();shore.setMatrixAt(i,dummy.matrix);}shore.instanceMatrix.needsUpdate=true;
   const treeShadows=new T.InstancedMesh(planeGeo,shadowMat,12);group.add(treeShadows);for(let i=0;i<12;i++){const right=i>=7,x=right?3.8+(i-7)*.43:-5+i*.6,z=-2.8+(i%3)*.48;dummy.position.set(x+.15,D.height(x,z,seed)+.02,z+.14);dummy.scale.set(.8,.65,1);dummy.rotation.set(-Math.PI/2,0,0);dummy.updateMatrix();treeShadows.setMatrixAt(i,dummy.matrix);}treeShadows.instanceMatrix.needsUpdate=true;
   // Small weathered marker belongs to the hill, not the HUD.
   const marker=new T.Group();group.add(marker);marker.position.set(-1.1,D.height(-1.1,-2.8,seed),-2.8);box(marker,[0,.33,0],[.2,.66,.2],rimMat);box(marker,[0,.67,0],[.7,.14,.3],rimMat);box(marker,[0,.82,0],[.16,.22,.16],mat('markerGlow','#b4d4bf'));
   // Exposed roots and crystal seams make the underside a sculpted object.
   const roots=new T.InstancedMesh(cylinderGeo,woodMat,11),crystals=new T.InstancedMesh(coneGeo,mat('crystal','#74b7bb',{emissive:'#365d68',emissiveIntensity:.6}),9);group.add(roots,crystals);
   for(let i=0;i<11;i++){const a=i/11*Math.PI*2,p=D.rim(a,seed,.94);dummy.position.set(p.x,-.5,p.z);dummy.rotation.set(.2,i,.25*Math.sin(i));dummy.scale.set(.025,.85+L.hash(seed+i)*.8,.025);dummy.updateMatrix();roots.setMatrixAt(i,dummy.matrix);}
   for(let i=0;i<9;i++){const a=i/9*Math.PI*2,p=D.rim(a,seed,.83);dummy.position.set(p.x,-1.25,p.z);dummy.rotation.set(Math.PI,0,.2);dummy.scale.set(.14,.65,.15);dummy.updateMatrix();crystals.setMatrixAt(i,dummy.matrix);}
   roots.instanceMatrix.needsUpdate=crystals.instanceMatrix.needsUpdate=true;
   trunk.visible=leaves.visible=false;const detail=art.landscape(group,seed);
   return{group,update:detail.update,dispose(){detail.dispose();scene.remove(group);for(const g of geos)g.dispose();for(const m of [trunk,leaves,stones,grass,flowers,roots,crystals,shore,treeShadows])m.dispose();}};
  }
  let paletteSignature='',gearSignature='',actionClock=0,nightMix=0,walkDistance=0,previousFoot=null;
  function palette(v,d){const hour=((v.worldTime||0)/3600)%24,night=hour<6||hour>19,biome=v.stage?.biome||'meadow',p=palettes[biome]||palettes.meadow;nightMix=night?1:0;
   const sig=biome+night;if(sig!==paletteSignature){paletteSignature=sig;const q=skyCanvas.getContext('2d'),gradient=q.createLinearGradient(0,0,0,128);gradient.addColorStop(0,night?'#101e35':'#344e60');gradient.addColorStop(1,night?'#35465c':'#8dabb0');q.fillStyle=gradient;q.fillRect(0,0,1,128);skyTex.needsUpdate=true;}
   for(const [key,color]of [['ground',p[1]],['road',p[2]],['leaves',p[3]]])if(mats[key])mats[key].color.lerp(new T.Color(color).multiplyScalar(night?.83:1),.035);
   ambient.intensity=night?1.65:2.0;sunlight.intensity=night?.8:1.9;sunlight.color.set(night?'#a5c8ea':'#ffe1a0');stars.visible=night;stars.position.set(0,5,-7);moon.position.set(-6,4,-5);moon.visible=night;clouds.visible=!night;clouds.position.set(v.s.reducedMotion?0:Math.sin(v.time*.008)*2,4,-2);
   const watery=!['cavern','city','neon'].includes(biome);water.visible=waterLines.visible=watery;water.position.set(1.8,.36,-2.8);
   for(let i=0;i<24;i++){const a=L.hash('ripple'+i)*Math.PI*2,rad=L.hash('rippler'+i)*.8;dummy.position.set(water.position.x+Math.cos(a)*rad,water.position.y+.012,water.position.z+Math.sin(a)*rad*.6);dummy.scale.set(.08+(Math.sin(v.time+i)+1)*.04,.008,.014);dummy.rotation.set(0,0,0);dummy.updateMatrix();waterLines.setMatrixAt(i,dummy.matrix);}waterLines.instanceMatrix.needsUpdate=true;
  }
  function render(v){if(disposed||lost)return;const start=performance.now(),stamp=start;if(lastRenderStamp){intervals.push(stamp-lastRenderStamp);if(intervals.length>1800)intervals.shift();}lastRenderStamp=stamp;frameCount++;
   const r=v.run||{cursor:v.s.routeStep||0,state:v.mode==='camp'?'camp':'travel',timer:v.s.timer||0,seed:v.seed||'preview'},p=L.progress(r),seed=v.seed||r.seed||'road',s=v.s,time=v.time||0;
   if(seed!==lastSeed){for(const ch of chunks.values())ch.dispose();chunks.clear();lastSeed=seed;lastDistance=p.distance;cameraX=p.distance;previousFoot=null;walkDistance=0;}
   const dt=Math.max(.001,Math.min(.1,(start-(lastVisualStamp||start-33))/1000));lastVisualStamp=start;lastTime=time;
   const distance=p.distance;lastDistance=lastDistance==null?distance:lastDistance+(distance-lastDistance)*Math.min(1,dt*18||1);
   const at=D.route(lastDistance,seed),camping=v.mode==='camp'||v.mode==='home'||r.state==='packing',goal=camping?1:0;
   campBlend+=(goal-campBlend)*Math.min(1,dt*2.8||1);
   if(!chunks.has(0))chunks.set(0,terrainChunk(0,seed));
   // Camera changes only framing of the same island, objects and actor IDs.
   viewMode=controls.mode;const aspect=(canvas.width||460)/(canvas.height||180);viewSpan+=(controls.span(aspect)-viewSpan)*(s.reducedMotion?1:Math.min(1,dt*6));const span=viewSpan;
   const desiredFocus=foot&&viewMode!=='glance'?new T.Vector3(foot.x,foot.y+(viewMode==='inspect'?.6:.15),foot.z):new T.Vector3(0,-.35,0);const pan=controls.pan;desiredFocus.x+=pan.x;desiredFocus.z+=pan.z;cameraFocus.lerp(desiredFocus,s.reducedMotion?1:Math.min(1,dt*6));const focus=cameraFocus;
   camera.left=-span*aspect/2;camera.right=span*aspect/2;camera.top=span/2;camera.bottom=-span/2;camera.position.set(focus.x+5.5,focus.y+10,focus.z+18);camera.lookAt(focus);camera.updateProjectionMatrix();
   palette(v,distance);chunks.get(0)?.update(time,s.reducedMotion);
   const task=s.campTask,objects=root.AcreCampLayout.objects;
   let action=camping?(s.campAction||'rest'):r.pending?(['battle','pursuit'].includes(r.pending.kind)?(s.blockUntil>time?'block':time-(s.attackAt||-10)<.28?'attack':(s.timer||0)>.85?'ready':'guard'):r.pending.kind==='gather'?'tend':'rest'):r.state==='travel'&&p.legProgress<.999?'walk':'rest';
   const targetFoot=camping?D.camp(task?[task.x,task.y]:[92,156],seed):at;
   const bridging=previousFoot&&Math.hypot(targetFoot.x-previousFoot.x,targetFoot.z-previousFoot.z)>.18;
   const actorPos=(camping||campBlend>.01)&&previousFoot?{x:previousFoot.x+(targetFoot.x-previousFoot.x)*Math.min(1,dt*4),y:previousFoot.y+(targetFoot.y-previousFoot.y)*Math.min(1,dt*4),z:previousFoot.z+(targetFoot.z-previousFoot.z)*Math.min(1,dt*4)}:targetFoot;
   if(bridging&&(campBlend>.01||camping))action='walk';
   actorPos.y=D.height(actorPos.x,actorPos.z,seed);foot={...actorPos};
   const walk=action.startsWith('walk'),opponent=D.route(distance+1.35,seed),screenDelta=(a,b)=>(a.x-b.x)*.956-(a.z-b.z)*.292,facingLeft=r.pending&&s.phase==='battle'?screenDelta(opponent,actorPos)<0:walk&&previousFoot&&screenDelta(actorPos,previousFoot)<-.0001,pose=action==='walkLeft'?'walk':action==='guard'?'rest':action;
   if(previousFoot&&walk)walkDistance+=Math.hypot(actorPos.x-previousFoot.x,actorPos.z-previousFoot.z);previousFoot={...actorPos};
   actionClock=walk?walkDistance*2.4:camping?root.AcreCamp.animationTime(task,time):pose==='attack'?time-(s.attackAt||0):time;
   const worn=!camping||task?.phase==='arrive'&&task.elapsed<1.4||r.state==='packing'&&task?.phase==='work'&&(s.timer||0)>2.6;
   gearSignature=JSON.stringify([s.appearance,v.gear,v.item]);const poseIndex=root.AcreActor.frame(pose,actionClock),key=gearSignature+pose+poseIndex+worn+facingLeft;
   refresh(actor,key,g=>{g.save();if(facingLeft){g.translate(96,0);g.scale(-1,1);}root.AcreActor.draw(g,48,80,s.appearance||{},v.item||{},pose,actionClock,v.gear||{},{groundShadow:false,packMode:worn?'worn':'placed',hideStowed:true,quilt:s.campKit?.quilt});g.restore();});
   setBillboard(actor,actorPos);voxelize();actor.m.visible=false;actorVoxels.position.copy(actor.m.position);actorVoxels.quaternion.copy(actor.m.quaternion).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),-.16));putShadow(actorShadow,actorPos);
   enemy.m.visible=enemyShadow.visible=!!r.pending&&s.phase==='battle';if(enemy.m.visible){const epos=opponent;if(lastEnemyHP!=null&&s.enemy<lastEnemyHP){hitNumber=Math.round(lastEnemyHP-s.enemy);hitAt=time;}lastEnemyHP=s.enemy;const ek=JSON.stringify([r.pending.name,Math.floor(time*6),Math.round(s.enemy||0),v.flash>0]);refresh(enemy,ek,g=>{g.save();if(facingLeft){g.translate(96,0);g.scale(-1,1);}root.AcreRenderer.enemy(g,48,80,root.AcreRenderer.family(r.pending),time,v.flash>0,(s.timer||0)>.85?'windup':time-(s.attackAt||0)<.2?'strike':'idle');g.restore();if(time-hitAt<.7&&hitNumber>0){g.fillStyle='#ffe3a4';g.font='bold 10px monospace';g.fillText('−'+hitNumber,34,18-Math.floor((time-hitAt)*8));}g.fillStyle='#1c3039';g.fillRect(27,24,42,4);g.fillStyle='#d0a07c';g.fillRect(28,25,40*Math.max(0,(s.enemy||0)/(s.enemyMax||1)),2);});setBillboard(enemy,epos);putShadow(enemyShadow,epos,1.2);}else lastEnemyHP=null;
   camp.visible=camping;pack.m.visible=packShadow.visible=camping&&!worn;companion.m.visible=true;
   if(camping){
    campPosition(tentGroup,objects.shelter.center,distance,seed);campPosition(fireGroup,objects.hearth.center,distance,seed);campPosition(bench,objects.bench,distance,seed);campPosition(stool,[186,157],distance,seed);campPosition(garden,objects.garden,distance,seed);campPosition(dock,root.AcreCampLayout.point('fish'),distance,seed);
    const progress=task?.phase==='arrive'?Math.min(1,task.elapsed/3.2):r.state==='packing'&&task?.phase==='work'?Math.max(.03,1-(s.timer||0)/4):1;tentGroup.scale.set(1,Math.max(.04,progress),1);
    // The established camp provides shelter; bedding remains dependent on owned kit.
    bed.visible=!!s.campKit?.tools.includes('bedroll');tent.material.opacity=1;tent.material.transparent=false;
    if(pose==='sleep'){tent.material.opacity=.38;tent.material.transparent=true;tent.material.depthWrite=false;}else tent.material.depthWrite=true;
    cottage.update(pose,nightMix);
    fireGroup.visible=!!s.campKit?.tools.includes('flint');pot.visible=!!s.campKit?.tools.includes('pot');garden.visible=s.campSite?.kind!=='shelter'&&(s.plots?.length||0)>0;dock.visible=!!s.campSite?.water;
    flame.scale.y=.43+(s.reducedMotion?0:Math.sin(time*10)*.05);coal.scale.y=.3+(s.reducedMotion?0:Math.sin(time*7)*.03);fireLight.intensity=nightMix?1.7:1;
    const pp=D.placedPack(seed);packFoot=pp;refresh(pack,gearSignature,g=>root.AcreRenderer.pack(g,32,30,v.gear||{}));setBillboard(pack,pp,50,64);putShadow(packShadow,pp,.8);
   }
   const petAt=camping?D.camp([170,160],seed):D.route(lastDistance-.75,seed);petAt.z+=.3;petAt.y=D.height(petAt.x,petAt.z,seed);
   refresh(companion,JSON.stringify([v.pet,Math.floor(time*4)]),g=>root.AcreRenderer.pet(g,32,50,v.pet||{},time));setBillboard(companion,petAt,50,64);
   if(s.phase==='battle'&&v.flash>0)actorVoxels.material.color.set('#fff4c8');else actorVoxels.material.color.set('#ffffff');
   weaponLight.visible=!!v.item?.light&&!camping;weaponLight.position.set(actorPos.x+.4,actorPos.y+1.1,actorPos.z+.2);weaponLight.color.set(v.item?.light?.color||'#aeddd4');
   reward.m.visible=!!v.reward;if(v.reward){refresh(reward,JSON.stringify(v.reward),g=>{if(v.reward.item)root.AcreRenderer.icon(g,v.reward.item);g.fillStyle=v.reward.color||'#e6d3a1';g.font='8px monospace';g.fillText('+'+(v.reward.item?'GEAR':'XP'),12,56);});const rp={x:actorPos.x+.8,y:actorPos.y+.8,z:actorPos.z};setBillboard(reward,rp,50,64);}
   renderer.render(scene,camera);costs.push(performance.now()-start);if(costs.length>1800)costs.shift();
  }
  const notice=document.createElement('div');notice.textContent='Graphics recovering · progress safe';notice.style.cssText='position:absolute;top:28px;left:8px;padding:5px;background:#192f39;color:#edddb9;font:11px system-ui;pointer-events:none;z-index:3';notice.hidden=true;canvas.parentElement?.append(notice);
  let observer=null;
  function resize(w,h){if(disposed)return;w=Math.max(1,Math.round(w||460));h=Math.max(1,Math.round(h||180));if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false);}
  resize(460,180);if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(entries=>{const r=entries[0].contentRect;resize(r.width,r.height);});observer.observe(canvas);}
  function onLost(e){e.preventDefault();lost=true;notice.hidden=false;canvas.setAttribute('aria-label','Graphics interrupted; game progress continues safely');}
  function onRestored(){lost=false;notice.hidden=true;actor.key=enemy.key=pack.key=companion.key=voxelKey='';lastRenderStamp=0;}
  let drag=null;canvas.style.touchAction='none';canvas.tabIndex=0;canvas.title='Scroll to zoom · drag to pan · double-click or Home to follow';
  const wheel=e=>{e.preventDefault();controls.wheel(e.deltaY*(e.deltaMode===1?16:1));};
  const down=e=>{if(e.button!==0)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture?.(e.pointerId);};
  const move=e=>{if(!drag||drag.id!==e.pointerId)return;controls.drag(e.clientX-drag.x,e.clientY-drag.y,viewSpan,canvas.clientHeight);drag.x=e.clientX;drag.y=e.clientY;};
  const up=e=>{if(drag?.id===e.pointerId){drag=null;if(canvas.hasPointerCapture?.(e.pointerId))canvas.releasePointerCapture(e.pointerId);}};
  const recenter=()=>controls.recenter(),keyInput=e=>{if(e.key==='Home'||e.key==='0'){e.preventDefault();recenter();}else if(e.key==='+'||e.key==='=')controls.wheel(-100);else if(e.key==='-')controls.wheel(100);};
  const listeners=[['wheel',wheel,{passive:false}],['pointerdown',down],['pointermove',move],['pointerup',up],['pointercancel',up],['dblclick',recenter],['keydown',keyInput]];for(const args of listeners)canvas.addEventListener(...args);
  canvas.addEventListener('webglcontextlost',onLost);canvas.addEventListener('webglcontextrestored',onRestored);
  const percentile=(a,p)=>a.length?a.slice().sort((a,b)=>a-b)[Math.floor((a.length-1)*p)]:0;
  return {render,resize,metrics:()=>({backend:'Three.js r180 WebGL2',frames:frameCount,intervalP50:percentile(intervals,.5),intervalP95:percentile(intervals,.95),missedFrameShare:intervals.length?intervals.filter(n=>n>50).length/intervals.length:0,cpuP95:percentile(costs,.95),chunks:chunks.size,view:viewMode,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,textures:renderer.info.memory.textures,geometries:renderer.info.memory.geometries,lost}),inspect:()=>({distance:lastDistance,view:viewMode,span:viewSpan,pan:controls.pan,zoom:controls.zoom,foot,packFoot,surface:foot?D.height(foot.x,foot.z,lastSeed):null,worldObject:'local-diorama:'+lastSeed,camera:camera.position.toArray(),camp:camp.visible,actor:actor.m.position.toArray(),pack:pack.m.position.toArray(),fire:fireGroup.position.toArray(),tent:tentGroup.position.toArray(),seed:lastSeed}),context:()=>renderer.getContext(),recenter(){controls.recenter();},toggleClose(){viewMode=controls.cycle();return viewMode;},dispose(){disposed=true;for(const args of listeners)canvas.removeEventListener(...args);notice.remove();observer?.disconnect();canvas.removeEventListener('webglcontextlost',onLost);canvas.removeEventListener('webglcontextrestored',onRestored);for(const ch of chunks.values())ch.dispose();for(const resource of resources)resource.dispose();actorVoxels.dispose();renderer.dispose();}};
 }
 root.AcreWorldView={create};
})(globalThis);
