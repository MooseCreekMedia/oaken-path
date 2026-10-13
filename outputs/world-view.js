import {createReferenceIsland} from './reference-island.js?v=living-art18';
import {createHauntedPresentation} from './haunted-presentation.js?v=living-art18';
import {createAtmosphere} from './living-atmosphere.js?v=living-art18';
import {createShore} from './shoreline.js';
import {createEnvironment} from './environment-life.js';
import {createTraveler} from './skinned-traveler.js';
import {loadHeroes} from './hero-assets.js';
/* A single GPU view of the existing simulation. Locally bundled Three.js r180. */
(function(root){
 'use strict';
 const T=root.AcreThree,L=root.AcreWorldLayout;
 const palettes={meadow:['#b4cbc5','#8db477','#b7aa7f','#37664d'],goldwood:['#d0c8ab','#89905c','#c8ba80','#606a40'],river:['#b0cbc8','#6c8f79','#c4b590','#355e57'],alpine:['#b6cbd2','#78919a','#b3b3a0','#344f60'],snow:['#c1d3de','#a6b8bd','#d9d5bd','#50667b'],cavern:['#1b293d','#364d50','#7f8271','#20343d'],neon:['#202d47','#3f6267','#667078','#26334d'],city:['#a5bcc1','#71857d','#afa98b','#3b5964'],ruins:['#a7b9b6','#7d8b73','#b9ac83','#405a55']};
 function create(canvas){
  const D={...L.diorama}; // Per-view projection state: inspector cannot redirect owner terrain.
  let renderer;
  try{renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:true,powerPreference:'low-power',preserveDrawingBuffer:false});}catch(e){console.warn('Miniature renderer unavailable; preserved Canvas view',e);return null;}
  renderer.setPixelRatio(1);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;renderer.outputColorSpace=T.SRGBColorSpace;
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-6.4,6.4,2.5,-2.5,.1,160);
  scene.fog=new T.Fog('#253b48',38,70);
  const underfill=new T.DirectionalLight('#8499c7',.75);underfill.position.set(-5,-3,12);scene.add(underfill);
  const ambient=new T.HemisphereLight('#d3dfce','#242719',1.1),sunlight=new T.DirectionalLight('#ffe4b2',2.1);sunlight.position.set(-8,16,9);scene.add(ambient,sunlight);sunlight.castShadow=true;sunlight.shadow.mapSize.set(1024,1024);Object.assign(sunlight.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:45});sunlight.shadow.bias=-.0004;sunlight.shadow.normalBias=.025;
  const resources=new Set(),chunks=new Map(),mats={};const cameraFocus=new T.Vector3(0,0,0);let foot=null,packFoot=null,viewMode='watch',viewSpan=D.views.watch;const controls=root.AcreDioramaCamera.create();let disposed=false,lost=false,lastSeed=null,lastBiome=null,lastDistance=null,cameraX=null,campBlend=0,lastTime=0,lastVisualStamp=0,lastRenderStamp=0,farBand=null;
  let terrainOrigin=0,curve=0,campWater=false,previousDistance=null,previousOrigin=null;const curveUniform={value:0},projection=root.AcreWorldProjection,heroes=loadHeroes(T);let adaptedPot=null,woodlandStump=null;let homeOffset=0;const rigidRoots=new Map(),rigidMaterials=new Map();let heroesAttached=false,swordCharms=[],swordItem=null,swordHeld=false,swordSocket=null,lastSwordTint='',lastHeldId=null;
  D.height=(x,z,seed)=>referenceActive?Math.max(reference.height(x+homeOffset,z),(Math.abs(x+homeOffset+1.2)<1.6&&z> -3.5&&z<.5)?.78:(Math.abs(x+homeOffset+1.2)<.8&&z>=.5&&z<1.9)?.78-.18*(z-.5)/1.4:0):L.diorama.field(x,z,seed,terrainOrigin,campWater,homeOffset);
  D.camp=(point,seed)=>{const {x,z}=root.AcreInteractions.sourcePoint(point);return{x:x-homeOffset,y:D.height(x-homeOffset,z,seed)+(referenceActive?0:point[0]<80&&z<.25?.5:0),z};};
  D.placedPack=seed=>{const x=(referenceActive?-2.6:-1.4)-homeOffset,z=referenceActive?1.15:-.6;return{x,y:D.height(x,z,seed),z};};
  const reference=createReferenceIsland(T,{scene,keep,camera,renderer});let referenceActive=false,displayScale=1;
  const intervals=[],costs=[];let frameCount=0,lastEnemyHP=null,hitNumber=0,hitAt=-10;
  function rememberRigid(obj,anchor){rigidRoots.set(obj,{position:obj.position.clone(),quaternion:obj.quaternion.clone(),anchor:{...anchor}});}
  function restoreRigid(){for(const [obj,v]of rigidRoots){obj.position.copy(v.position);obj.quaternion.copy(v.quaternion);}rigidRoots.clear();}
  function bendRigid(){for(const [obj,v]of rigidRoots){const f=projection.frame(v.anchor,curve),basis=new T.Matrix4().makeBasis(new T.Vector3(...f.x),new T.Vector3(...f.y),new T.Vector3(...f.z)),q=new T.Quaternion().setFromRotationMatrix(basis),offset=v.position.clone().sub(new T.Vector3(v.anchor.x,v.anchor.y,v.anchor.z)).applyQuaternion(q);obj.position.set(f.anchor.x+offset.x,f.anchor.y+offset.y,f.anchor.z+offset.z);obj.quaternion.premultiply(q);obj.traverse(o=>{if(!o.material)return;const clone=m=>{if(m.userData.acreRigid)return m;if(!rigidMaterials.has(m)){const n=m.clone();n.userData={acreRigid:true};n.onBeforeCompile=()=>{};n.customProgramCacheKey=()=> 'acre-rigid';rigidMaterials.set(m,n);keep(n);}return rigidMaterials.get(m);};o.material=Array.isArray(o.material)?o.material.map(clone):clone(o.material);});}}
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
  const traveler=createTraveler(T,keep);scene.add(traveler.root);const haunted=createHauntedPresentation(T,{renderer,scene,camera,traveler,keep});let heroScale=1,bodyYaw=.3,seatedEmphasis=0;
  const journal=new T.Group();journal.name='TravelerJournal';scene.add(journal);for(const sign of [-1,1]){const leaf=box(journal,[sign*.09,0,0],[.18,.012,.23],mat('journalPaper','#d5b99a'));leaf.rotation.z=sign*.12;for(let i=0;i<4;i++)box(journal,[sign*.09,.012,-.07+i*.04],[.13,.004,.005],mat('journalInk','#4d6368'));}box(journal,[0,-.016,0],[.38,.018,.25],mat('journalCover','#41293e'));
  const actorShadow=shadow(),enemyShadow=shadow(),packShadow=shadow();
  const weaponLight=new T.PointLight('#aeddd4',.65,2.4,2);scene.add(weaponLight);
  const heldCanvas=document.createElement('canvas');heldCanvas.width=heldCanvas.height=96;const held=billboard(heldCanvas,2.4);held.m.name='LegacyHeldPlane';const charm=new T.Group();charm.name='EquippedCharm';scene.add(charm);const charmRing=mesh(keep(new T.TorusGeometry(.075,.018,6,12)),mat('heldCharm','#79c986'),charm);const charmCore=mesh(sphereGeo,mat('charmCore','#a5d49b'),charm);charmCore.scale.set(.035,.05,.025);
  const rewardCanvas=document.createElement('canvas');rewardCanvas.width=rewardCanvas.height=64;const reward=billboard(rewardCanvas,1.5);
  function setBillboard(obj,p,footY=80,pixels=96){obj.m.quaternion.copy(camera.quaternion);const h=obj.m.scale.y;const offset=new T.Vector3(0,(footY/pixels-.5)*h,0).applyQuaternion(camera.quaternion);obj.m.position.set(p.x+offset.x,p.y+offset.y,p.z+offset.z);}
  function putShadow(m,p,scale=1){m.position.set(p.x,p.y+.012,p.z);m.scale.set(.34*scale,.16*scale,1);}
  function refresh(obj,key,paint){if(obj.key===key)return;obj.g.clearRect(0,0,obj.c.width,obj.c.height);paint(obj.g);obj.tx.needsUpdate=true;obj.key=key;}
  function surfaceTexture(kind){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle=kind==='road'?'#77626b':'#6d7b7c';g.fillRect(0,0,128,128);for(let i=0;i<2200;i++){const x=L.hash(kind+'x'+i)*128,y=L.hash(kind+'y'+i)*128;g.strokeStyle=kind==='road'?(i%3?'#271c3288':'#bd9d8c44'):(i%3?'#27374088':'#7d9b9d44');g.lineWidth=.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+1,y-2-L.hash(i)*3);g.stroke();}const tx=texture(c);tx.wrapS=tx.wrapT=T.RepeatWrapping;return tx;}
  const groundTexture=surfaceTexture('grass'),roadTexture=surfaceTexture('road');
  const environment=createEnvironment(T,{L,D,keep,scene,mat});
  const shore=createShore(T,{D,L,keep,scene,mat});
  const atmosphere=createAtmosphere(T,{D,L,keep,scene,mat});
  const art=root.AcreDioramaArt.create({T,L,D,keep,mat,box,mesh,boxGeo,sphereGeo,cylinderGeo,texture});
  const skyCanvas=document.createElement('canvas');skyCanvas.width=1;skyCanvas.height=128;const skyTex=texture(skyCanvas),companionBackdrop=new T.Color('#121a21');scene.background=skyTex;
  const starPositions=new Float32Array(60*3);for(let i=0;i<60;i++){starPositions[i*3]=L.hash('starx'+i)*70-35;starPositions[i*3+1]=-1+L.hash('stary'+i)*1.5;starPositions[i*3+2]=-8-L.hash('starz'+i)*3;}
  const starGeo=keep(new T.BufferGeometry());starGeo.setAttribute('position',new T.BufferAttribute(starPositions,3));const stars=new T.Points(starGeo,keep(new T.PointsMaterial({color:'#eadfbe',size:.045,transparent:true,opacity:.7})));scene.add(stars);
  const moon=mesh(keep(new T.SphereGeometry(.36,8,6)),keep(new T.MeshBasicMaterial({color:'#ece2bd'})));
  const mountains=new T.InstancedMesh(coneGeo,mat('mountains','#6d8a8b'),18);scene.add(mountains);
  const dummy=new T.Object3D();for(let i=0;i<18;i++){dummy.position.set((i-9)*5,-2.3,-9-L.hash('mz'+i)*3);dummy.scale.set(3+L.hash('mw'+i)*4,2+L.hash('mh'+i)*2,2);dummy.updateMatrix();mountains.setMatrixAt(i,dummy.matrix);}mountains.instanceMatrix.needsUpdate=true;
  const cloudCanvas=document.createElement('canvas');cloudCanvas.width=64;cloudCanvas.height=16;const cq=cloudCanvas.getContext('2d');cq.fillStyle='#bdcdbd';cq.fillRect(3,9,58,5);cq.fillStyle='#e4e2c9';cq.fillRect(8,5,46,6);cq.fillRect(17,2,22,5);cq.fillRect(35,4,14,5);const cloudTexture=texture(cloudCanvas);
  const clouds=new T.InstancedMesh(planeGeo,keep(new T.MeshBasicMaterial({map:cloudTexture,transparent:true,alphaTest:.3,depthWrite:false,side:T.DoubleSide})),14);scene.add(clouds);for(let i=0;i<14;i++){dummy.position.set(i*5-35,-.6+L.hash('cloud'+i)*.5,-8-L.hash('cz'+i)*2);dummy.scale.set(2+L.hash('cw'+i)*3,.7,1);dummy.rotation.x=-.36;dummy.updateMatrix();clouds.setMatrixAt(i,dummy.matrix);}clouds.instanceMatrix.needsUpdate=true;
  mountains.visible=false;
  const water=mesh(keep(new T.CircleGeometry(1,24)),mat('water','#356576',{transparent:true,opacity:.8,side:T.DoubleSide}));water.rotation.x=-Math.PI/2;water.scale.set(1.25,.72,1);
  const waterLines=new T.InstancedMesh(boxGeo,mat('ripples','#9ce1db'),24);scene.add(waterLines);
  const camp=new T.Group();scene.add(camp);const tentGroup=new T.Group();camp.add(tentGroup);
  const tentMat=mat('tent','#b78c5b',{side:T.DoubleSide}),tentDark=mat('tentdark','#665d48'),woodMat=mat('wood','#4a3540'),rimMat=mat('stones','#6d6077'),metalMat=mat('metal','#493b50');
  const tentGeometry=keep(new T.BufferGeometry());tentGeometry.setAttribute('position',new T.Float32BufferAttribute([-.8,0,-.55, 0,1.15,-.55, -.8,0,.55, 0,1.15,-.55,0,1.15,.55,-.8,0,.55, 0,1.15,-.55,.8,0,-.55,0,1.15,.55, .8,0,-.55,.8,0,.55,0,1.15,.55, -.8,0,-.55,.8,0,-.55,0,1.15,-.55],3));tentGeometry.computeVertexNormals();const tent=mesh(tentGeometry,tentMat,tentGroup);
  const bed=box(tentGroup,[0,.055,0],[1.05,.1,.7],mat('bed','#3e334e'));
  box(tentGroup,[0,.13,-.32],[.38,.14,.15],mat('pillow','#e0d2af'));
  const pole=box(tentGroup,[0,.55,-.55],[.035,1.1,.035],woodMat);
  const fireGroup=new T.Group();camp.add(fireGroup);for(let i=0;i<8;i++){const a=i*Math.PI/4;box(fireGroup,[Math.cos(a)*.3,.07,Math.sin(a)*.3],[.15,.13,.12],rimMat);}
  box(fireGroup,[0,.09,0],[.5,.1,.14],woodMat).rotation.y=.4;
  const flame=mesh(coneGeo,keep(new T.MeshBasicMaterial({color:'#ffd49a'})),fireGroup);flame.position.y=.28;flame.scale.set(.14,.48,.14);
  const coal=mesh(coneGeo,keep(new T.MeshBasicMaterial({color:'#ed795a'})),fireGroup);coal.position.y=.23;coal.scale.set(.22,.31,.17);
  const kettleHandle=mesh(keep(new T.TorusGeometry(.19,.018,5,12,Math.PI)),mat('kettleCopper','#bc8a68'),fireGroup);kettleHandle.position.set(0,.59,0);kettleHandle.rotation.z=.0;
  const kettleSpout=mesh(keep(new T.ConeGeometry(.045,.18,6)),metalMat,fireGroup);kettleSpout.position.set(.18,.56,0);kettleSpout.rotation.z=-1.0;
  const fireLight=new T.PointLight('#ffb469',1.3,3,2);fireLight.position.y=.5;fireGroup.add(fireLight);
  const bench=new T.Group();camp.add(bench);box(bench,[.2,.34,0],[.9,.1,.38],woodMat);box(bench,[-.1,.17,0],[.08,.35,.3],woodMat);box(bench,[.5,.17,0],[.08,.35,.3],woodMat);
  const pot=mesh(cylinderGeo,metalMat,fireGroup);pot.scale.set(.16,.18,.16);pot.position.set(0,.48,0);box(fireGroup,[.28,.75,0],[.04,.6,.04],woodMat);
  const cookSteam=new T.Group();fireGroup.add(cookSteam);for(let i=0;i<3;i++){const m=mesh(sphereGeo,mat('steam','#e4d9bd',{transparent:true,opacity:.45,depthWrite:false}),cookSteam);m.scale.setScalar(.035);m.position.set(0,.7+i*.12,0);}
  const ladle=box(scene,[0,0,0],[.018,1,.018],woodMat);ladle.name='CookingLadle';const bowl=mesh(sphereGeo,metalMat);bowl.name='LadleBowl';bowl.scale.set(.065,.025,.065);
  const fishing=new T.Group();fishing.name='FishingAssembly';scene.add(fishing);const rod=box(fishing,[0,.475,.443],[.025,1.3,.025],woodMat);rod.rotation.x=.75;const line=box(fishing,[0,.35,.886],[.007,1.4,.007],mat('fishline','#d7d6b1'));
  const bobber=mesh(sphereGeo,mat('bobber','#d9a36b'));fishing.remove(line);scene.add(line);const catchFish=new T.Group();scene.add(catchFish);const fishBody=mesh(sphereGeo,mat('catchFish','#8dbeb9'),catchFish);fishBody.scale.set(.13,.05,.04);const fishTail=mesh(coneGeo,mat('catchTail','#c4d6bd'),catchFish);fishTail.scale.set(.06,.1,.04);fishTail.rotation.z=Math.PI/2;fishTail.position.x=-.13;bobber.position.set(0,-.28,.886);bobber.scale.setScalar(.035);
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
  const legacyShelter=[...tentGroup.children];
  const stool=new T.Group();stool.name='CampSeat';camp.add(stool);box(stool,[0,.38,0],[.52,.08,.46],woodMat);for(const x of [-.20,.20])box(stool,[x,.18,0],[.055,.36,.36],woodMat);
  function campPosition(m,point,anchor,seed){const p=D.camp(point,seed);m.position.set(p.x,p.y,p.z);return p;}
  function terrainChunk(index,seed){
   const group=new T.Group();scene.add(group);const geos=[],groundVertices=[],roadVertices=[],N=80,R=20;
   function surface(vertices,material,kind){const geo=new T.BufferGeometry();geos.push(geo);const attr=new T.Float32BufferAttribute(vertices,3);attr.setUsage(T.DynamicDrawUsage);geo.setAttribute('position',attr);geo.setAttribute('color',new T.Float32BufferAttribute(vertices.map((n,i)=>{const x=vertices[i-i%3],z=vertices[i-i%3+2],a=.76+.12*Math.sin(x*2.2+z*3)+.08*Math.cos(x*6-z*2);return i%3===0?a*.92:i%3===1?a:a*.82;}),3));geo.setAttribute('uv',new T.Float32BufferAttribute(vertices.flatMap((n,i)=>i%3===0?[n*.6,vertices[i+2]*.6]:[]),2));geo.computeVertexNormals();const m=mesh(geo,material,group);m.frustumCulled=false;if(kind==='ground'){groundVertices.push(geo);m.name='source-terrain';}if(kind==='road')roadVertices.push(geo);return m;}
   const pos=[];function top(r,i){const a=i/N*Math.PI*2,p=D.rim(a,seed,r/R);return[p.x,D.height(p.x,p.z,seed),p.z];}
   for(let r=0;r<R;r++)for(let i=0;i<N;i++){pos.push(...top(r,i),...top(r+1,i+1),...top(r+1,i));if(r)pos.push(...top(r,i),...top(r,i+1),...top(r+1,i+1));}
   surface(pos,mat('ground','#b0c582',{map:groundTexture,vertexColors:true}),'ground');
   const strata=[['sod','#4f754e',1,0],['soilside','#a17a53',.98,-.48],['rockside','#656c76',.88,-1.4],['deepstone','#53627d',.66,-3.1],['rootstone','#344964',.28,-4.3],['tipstone','#425574',0,-5.0]];
   const rimTop=[];
   for(let k=0;k<strata.length-1;k++){const v=[],a=strata[k],b=strata[k+1];function at(layer,i){const p=D.rim(i/N*Math.PI*2,seed,layer[2]);return[p.x,k===0&&layer===a?D.height(p.x,p.z,seed):layer[3],p.z];}
    for(let i=0;i<N;i++)v.push(...at(a,i),...at(a,i+1),...at(b,i),...at(a,i+1),...at(b,i+1),...at(b,i));
    const m=surface(v,mat(a[0],a[1]));m.userData.globeSurface=true;if(k===0)rimTop.push(m.geometry);
   }
   const road=[];for(let i=0;i<120;i++)road.push(...Array(18).fill(0));surface(road,mat('road','#c3ae7f',{map:roadTexture}),'road');
   let detail=art.landscape(group,seed);let detailGroup=group.children.at(-1),lastOrigin=Infinity,detailOrigin=terrainOrigin,lastWater=campWater;
   function update(time,calm,camping){
    if(Math.abs(lastOrigin-terrainOrigin)>.04||lastWater!==campWater){lastWater=campWater;lastOrigin=terrainOrigin;
     for(const geo of groundVertices){const a=geo.attributes.position,uv=geo.attributes.uv;for(let i=0;i<a.count;i++)uv.setX(i,(a.getX(i)+terrainOrigin)*.6);uv.needsUpdate=true;for(let i=0;i<a.count;i++)a.setY(i,D.height(a.getX(i),a.getZ(i),seed));a.needsUpdate=true;geo.computeVertexNormals();}
     for(const geo of rimTop){const a=geo.attributes.position;for(let i=0;i<a.count;i++)if(i%6===0||i%6===1||i%6===3)a.setY(i,D.height(a.getX(i),a.getZ(i),seed));a.needsUpdate=true;geo.computeVertexNormals();}
     const a=roadVertices[0].attributes.position;let n=0;function edge(x,side){const z=L.path(x+terrainOrigin,seed).z+side*.29;return[x,D.height(x,z,seed)+.025,z];}
     for(let i=0;i<120;i++){const x=-6+i*.1,b=x+.1;for(const p of [edge(x,-1),edge(b,1),edge(b,-1),edge(x,-1),edge(x,1),edge(b,1)])a.setXYZ(n++,...p);}a.needsUpdate=true;roadVertices[0].computeVertexNormals();
    }
    if(camping&&homeOffset===0&&Math.abs(detailOrigin-terrainOrigin)>.1){detail.dispose();group.remove(detailGroup);detail=art.landscape(group,seed);detailGroup=group.children.at(-1);detailOrigin=terrainOrigin;}
    detailGroup.visible=camping&&homeOffset<7;detailGroup.position.x=-homeOffset;detail.update(time,calm,viewSpan);
   }
   return{group,update,dispose(){detail.dispose();scene.remove(group);for(const g of geos)g.dispose();}};
  }
  // Three bounded source-coordinate chunks enter and leave the local terrain window.
  // Stable world-x and seed identify props; existing reward simulation owns progress.
  const stream=new Map();
  function streamScenery(seed,camping){
   const center=Math.floor(terrainOrigin/8),wanted=new Set([center-1,center,center+1]);
   for(const [i,ch]of stream)if(!wanted.has(i)){scene.remove(ch.group);for(const m of ch.meshes)m.dispose();stream.delete(i);}
   for(const i of wanted)if(!stream.has(i)){const group=new T.Group(),rows=[],meshes=[];scene.add(group);
    for(let k=0;k<9;k++){const key=seed+':segment:'+i+':'+k;rows.push({x:i*8+L.hash(key+'x')*8,z:(L.hash(key+'z')-.5)*7,scale:.6+L.hash(key+'s')*.7,kind:L.hash(key+'kind')});}
    const trunks=new T.InstancedMesh(cylinderGeo,woodMat,9),canopy=new T.InstancedMesh(sphereGeo,mat('streamCanopy','#49646e'),36),rocks=new T.InstancedMesh(sphereGeo,rimMat,9);group.add(trunks,canopy,rocks);meshes.push(trunks,canopy,rocks);stream.set(i,{group,rows,meshes,trunks,canopy,rocks});
   }
   for(const [i,ch]of stream){ch.group.visible=!camping||homeOffset>0;ch.rows.forEach((p,k)=>{const x=p.x-terrainOrigin,z=p.z,visible=D.contains(x,z,seed)&&Math.abs(z-L.path(p.x,seed).z)>.65,h=D.height(x,z,seed),scale=visible?p.scale:0;
    dummy.position.set(x,h+.6*scale,z);dummy.scale.set(.075*scale,1.2*scale,.075*scale);dummy.rotation.set(0,0,0);dummy.updateMatrix();ch.trunks.setMatrixAt(k,dummy.matrix);
    for(let j=0;j<4;j++){dummy.position.set(x+Math.sin(j*2)*.25*scale,h+(1.2+j*.16)*scale,z+Math.cos(j*2)*.22*scale);dummy.scale.set(.46*scale,.48*scale,.43*scale);dummy.updateMatrix();ch.canopy.setMatrixAt(k*4+j,dummy.matrix);}
    dummy.position.set(x+.3,h+.08,z+.2);dummy.scale.set(.2*scale,.13*scale,.17*scale);dummy.updateMatrix();ch.rocks.setMatrixAt(k,dummy.matrix);
   });for(const m of ch.meshes){m.instanceMatrix.needsUpdate=true;m.frustumCulled=false;}}
  }
  let lastHomePose=null;let currentPose='rest',lastTimeTask=0;let paletteSignature='',gearSignature='',actionClock=0,nightMix=0,walkDistance=0,previousFoot=null;
  function palette(v,d){const hour=v.s.lifeDay?.enabled?root.AcreLifeDay.hour(v.s):v.s.worldClock?root.AcreWorldClock.date(v.s.worldClock).hour:(v.worldTime||0)/3600%24,night=hour<6||hour>19,biome=v.stage?.biome||'meadow',p=palettes[biome]||palettes.meadow;nightMix=night?1:0;
   if(root.AcreCompanion&&!new URLSearchParams(location.search).has('overlay'))scene.background=companionBackdrop;
   const season=v.s.worldClock?root.AcreWorldClock.date(v.s.worldClock).season:0;const sig=biome+night+season;if(sig!==paletteSignature){paletteSignature=sig;const q=skyCanvas.getContext('2d'),gradient=q.createLinearGradient(0,0,0,128);gradient.addColorStop(0,night?'#040b20':'#111d2c');gradient.addColorStop(1,night?'#122440':'#36485a');q.fillStyle=gradient;q.fillRect(0,0,1,128);skyTex.needsUpdate=true;}
   for(const [key,color]of [['ground',({spring:'#667a7c',summer:'#5a7376',autumn:'#846779',winter:'#9babb9'})[season]||'#667a7c'],['road','#89717a'],['leaves','#415967']])if(mats[key])mats[key].color.lerp(new T.Color(color).multiplyScalar(night?.83:1),.035);
   const daylight=Math.max(0,Math.sin((hour-6)/12*Math.PI));underfill.intensity=night?.70:.24;ambient.intensity=night?.90:1.0+daylight*.20;sunlight.intensity=night?.9:1.9+daylight*.9;sunlight.position.set(Math.cos((hour-6)/12*Math.PI)*12,5+daylight*12,9);sunlight.color.set(night?'#829fd5':'#ffe3b2');stars.visible=night;stars.position.set(0,5,-7);moon.position.set(-6,4,-5);moon.visible=night;clouds.visible=!night;clouds.position.set(v.s.reducedMotion?0:Math.sin(v.time*.008)*2,4,-2);stars.visible=moon.visible=clouds.visible=false; // Celestial scenery is deferred; never cuts across orbiting physical world.
   const watery=!['cavern','city','neon'].includes(biome);water.visible=waterLines.visible=watery;water.position.set(1.8,.36,-2.8);
   for(let i=0;i<24;i++){const a=L.hash('ripple'+i)*Math.PI*2,rad=L.hash('rippler'+i)*.8;dummy.position.set(water.position.x+Math.cos(a)*rad,water.position.y+.012,water.position.z+Math.sin(a)*rad*.6);dummy.scale.set(.08+(Math.sin(v.time+i)+1)*.04,.008,.014);dummy.rotation.set(0,0,0);dummy.updateMatrix();waterLines.setMatrixAt(i,dummy.matrix);}waterLines.instanceMatrix.needsUpdate=true;
  }
  function render(v){if(disposed||lost)return;scene.scale.setScalar(1);scene.updateMatrixWorld(true);restoreRigid();const start=performance.now(),stamp=start;if(lastRenderStamp){intervals.push(stamp-lastRenderStamp);if(intervals.length>1800)intervals.shift();}lastRenderStamp=stamp;frameCount++;
   const r=v.run||{cursor:v.s.routeStep||0,state:v.mode==='camp'?'camp':'travel',timer:v.s.timer||0,seed:v.seed||'preview'},p=L.progress(r),seed=v.seed||r.seed||'road',s=v.s,time=v.time||0;
   if(seed!==lastSeed){for(const ch of stream.values()){scene.remove(ch.group);for(const m of ch.meshes)m.dispose();}stream.clear();for(const ch of chunks.values())ch.dispose();chunks.clear();lastSeed=seed;lastDistance=p.distance;cameraX=p.distance;previousFoot=null;previousDistance=null;previousOrigin=null;walkDistance=0;}
   const dt=Math.max(.001,Math.min(.1,(start-(lastVisualStamp||start-33))/1000));lastVisualStamp=start;lastTime=time;
   const distance=p.distance;lastDistance=lastDistance==null?distance:lastDistance+(distance-lastDistance)*Math.min(1,dt*18||1);
   homeOffset=s.lifeDay?.enabled&&s.lifeDay.outing?s.lifeDay.outing.offset||0:0;terrainOrigin=lastDistance+homeOffset;const at=L.diorama.expedition(lastDistance,seed,terrainOrigin),camping=v.mode==='camp'||v.mode==='home'||r.state==='packing',goal=camping?1:0;
   referenceActive=reference.ready&&camping&&homeOffset<.01;D.referenceHome=referenceActive;campWater=camping&&!!(s.campSite?.water||s.homePondV1?.visited);
   campBlend+=(goal-campBlend)*Math.min(1,dt*2.8||1);
   if(!chunks.has(0))chunks.set(0,terrainChunk(0,seed));
   // Camera changes only framing of the same island, objects and actor IDs.
   viewMode=controls.mode;const aspect=(canvas.width||460)/(canvas.height||240);
   viewSpan+=((controls.span(aspect)*(root.AcreCompanion&&controls.goal==='world'&&controls.mode==='watch'?1.22:1))-viewSpan)*(s.reducedMotion?1:Math.min(1,dt*6));const span=viewSpan;
   // Camera optics own magnification. Only explicit Glance uses storybook actor emphasis.
   heroScale=controls.mode==='glance'?4.8:1.4;displayScale=1;
   // Source geography stays rigid at every camera scale; no zoom-driven terrain folding.
   curve=0;curveUniform.value=0;
   const desiredFocus=new T.Vector3(0,root.AcreCompanion?-2:-1.2,0),pan=controls.pan;
   if(controls.goal==='traveler'&&foot)desiredFocus.set(foot.x,foot.y+.68*heroScale,foot.z);
   desiredFocus.x+=pan.x;desiredFocus.z+=pan.z;cameraFocus.lerp(desiredFocus,s.reducedMotion?1:Math.min(1,dt*6));const focus=cameraFocus;
   camera.left=-span*aspect/2;camera.right=span*aspect/2;camera.top=span/2;camera.bottom=-span/2;
   const orbit=controls.orbit,radius=32;camera.position.set(focus.x+Math.sin(orbit.yaw)*Math.cos(orbit.pitch)*radius,focus.y+Math.sin(orbit.pitch)*radius,focus.z+Math.cos(orbit.yaw)*Math.cos(orbit.pitch)*radius);camera.lookAt(focus);camera.updateProjectionMatrix();camera.updateMatrixWorld();
   palette(v,distance);chunks.get(0)?.update(time,s.reducedMotion,camping);chunks.get(0).group.visible=!referenceActive;streamScenery(seed,camping);waterLines.visible=false;water.visible=campWater&&homeOffset<7&&!['cavern','city','neon'].includes(v.stage?.biome);water.position.set(2.1-homeOffset,D.height(2.1-homeOffset,-2.4,seed)+.24,-2.4);water.scale.set(1.65,1.05,1);if(referenceActive)water.position.set(3.5,.43,1.65);
   const homePose=camping?root.AcreHomeLife?.pose(s):null;lastHomePose=homePose;const task=homePose?{...s.campTask,elapsed:homePose.elapsed,action:homePose.action,phase:homePose.action==='walk'?'move':'work'}:s.campTask;lastTimeTask=task?.elapsed||0;const objects=root.AcreCampLayout.objects;
   let action=s.lifeDay?.enabled&&s.lifeDay.outing?(s.campAction==='walkLeft'?'walkLeft':'walk'):camping?(s.campAction||'rest'):r.pending?(['battle','pursuit'].includes(r.pending.kind)?(s.blockUntil>time?'block':time-(s.attackAt||-10)<.28?'attack':(s.timer||0)>.85?'ready':'guard'):r.pending.kind==='gather'?'tend':'rest'):r.state==='travel'&&p.legProgress<.999?'walk':'rest';
   if(homePose)action=homePose.action;
   const outing=s.lifeDay?.enabled?s.lifeDay.outing:null;const targetFoot=homePose?{...homePose.p,y:homePose.p.y+(homePose.action==='sleep'?.50:0)}:outing?.stage==='hike'?{x:outing.x-homeOffset,y:D.height(outing.x-homeOffset,outing.z,seed),z:outing.z}:camping?D.camp(task?[task.x,task.y]:[92,156],seed):at;
   const bridging=previousFoot&&Math.hypot(targetFoot.x-previousFoot.x,targetFoot.z-previousFoot.z)>.18;
   const actorPos=(camping||campBlend>.01)&&previousFoot?{x:previousFoot.x+(targetFoot.x-previousFoot.x)*Math.min(1,dt*4),y:previousFoot.y+(targetFoot.y-previousFoot.y)*Math.min(1,dt*4),z:previousFoot.z+(targetFoot.z-previousFoot.z)*Math.min(1,dt*4)}:targetFoot;
   if(bridging&&(campBlend>.01||camping))action='walk';
   actorPos.y=homePose?actorPos.y:D.height(actorPos.x,actorPos.z,seed)+(camping&&!referenceActive?L.diorama.shelterFloor(actorPos.x+homeOffset,actorPos.z,action==='sleep'):0);foot={...actorPos};
   const walk=action.startsWith('walk'),opponent=L.diorama.expedition(distance+1.35,seed,terrainOrigin),screenDelta=(a,b)=>(a.x-b.x)*.956-(a.z-b.z)*.292,facingLeft=outing?.stage==='hike'?outing.returning:r.pending&&s.phase==='battle'?screenDelta(opponent,actorPos)<0:walk&&previousFoot&&screenDelta(actorPos,previousFoot)<-.0001,pose=action==='walkLeft'?'walk':action==='guard'?'rest':action;
   if(previousFoot&&walk)walkDistance+=Math.hypot(actorPos.x-previousFoot.x+(previousOrigin==null?0:terrainOrigin-previousOrigin),actorPos.z-previousFoot.z);previousFoot={...actorPos};previousDistance=lastDistance;previousOrigin=terrainOrigin;
   actionClock=walk?walkDistance*2.4:camping?root.AcreCamp.animationTime(task,time):pose==='attack'?time-(s.attackAt||0):time;
   if(pose==='fish')actionClock=task?.elapsed||0;
   currentPose=pose;const swordType=/^(long-blade|short-blade)$/.test(v.item?.visual||'')||(!v.item?.visual&&v.item?.kind==='blade');const worn=!camping||task?.phase==='arrive'&&task.elapsed<1.4||r.state==='packing'&&task?.phase==='work'&&(s.timer||0)>2.6;
   gearSignature=JSON.stringify([s.appearance,v.gear,v.item]);const poseIndex=root.AcreActor.frame(pose,actionClock),key=gearSignature+pose+poseIndex+worn+facingLeft+heroes.ready;
   refresh(actor,key,g=>{g.save();if(facingLeft){g.translate(96,0);g.scale(-1,1);}root.AcreActor.draw(g,48,80,s.appearance||{},v.item||{},pose,actionClock,v.gear||{},{hideWeapon:heroes.ready&&swordType||pose==='fish',groundShadow:false,packMode:worn?'worn':'placed',hideStowed:true,quilt:s.campKit?.quilt});g.restore();});
   if(homePose?.room==='foyer'&&homePose.action==='cook')fireGroup.position.set(-3.45,1.36,-.45);
   setBillboard(actor,actorPos);actor.m.visible=actorVoxels.visible=false;traveler.root.position.set(actorPos.x,actorPos.y,actorPos.z);const targetYaw=pose==='sleep'?-Math.PI/2:pose==='fish'?Math.atan2(water.position.x-actorPos.x,water.position.z-actorPos.z):['cook','fire','roast'].includes(pose)?Math.atan2(fireGroup.position.x-actorPos.x,fireGroup.position.z-actorPos.z):walk?(facingLeft?-Math.PI/2:Math.PI/2):.3;bodyYaw+=Math.atan2(Math.sin(targetYaw-bodyYaw),Math.cos(targetYaw-bodyYaw))*Math.min(1,dt*7);traveler.root.quaternion.setFromAxisAngle(new T.Vector3(0,1,0),bodyYaw);if(pose==='sleep')traveler.root.position.x-=.15;traveler.root.scale.setScalar(heroScale);traveler.update({pose,t:actionClock,contact:homePose?.room==='foyer'&&pose==='cook'?{right:[-2.90,2.10,-.30],left:[-2.90,2.00,-.55]}:null,appearance:s.appearance,gear:v.gear,worn,fish:root.AcreLifeDay?.fishing(task?.elapsed||0),calm:s.reducedMotion,span:controls.mode==='glance'?20:controls.goal==='traveler'?2.8:6,seat:camping&&['rest','read'].includes(task?.action)});if(homePose?.room==='loft'&&pose==='sleep'){const b=traveler.bounds(),center=b.getCenter(new T.Vector3());traveler.root.position.x+=-1.2-center.x;traveler.root.position.z+=-2.3-center.z;traveler.root.position.y+=3.81-b.min.y;}putShadow(actorShadow,actorPos,Math.min(2,heroScale));
   enemy.m.visible=enemyShadow.visible=!!r.pending&&s.phase==='battle';if(enemy.m.visible){const epos=opponent;if(lastEnemyHP!=null&&s.enemy<lastEnemyHP){hitNumber=Math.round(lastEnemyHP-s.enemy);hitAt=time;}lastEnemyHP=s.enemy;const ek=JSON.stringify([r.pending.name,Math.floor(time*6),Math.round(s.enemy||0),v.flash>0]);refresh(enemy,ek,g=>{g.save();if(facingLeft){g.translate(96,0);g.scale(-1,1);}root.AcreRenderer.enemy(g,48,80,root.AcreRenderer.family(r.pending),time,v.flash>0,(s.timer||0)>.85?'windup':time-(s.attackAt||0)<.2?'strike':'idle');g.restore();if(time-hitAt<.7&&hitNumber>0){g.fillStyle='#ffe3a4';g.font='bold 10px monospace';g.fillText('−'+hitNumber,34,18-Math.floor((time-hitAt)*8));}g.fillStyle='#1c3039';g.fillRect(27,24,42,4);g.fillStyle='#d0a07c';g.fillRect(28,25,40*Math.max(0,(s.enemy||0)/(s.enemyMax||1)),2);});setBillboard(enemy,epos);putShadow(enemyShadow,epos,1.2);}else lastEnemyHP=null;
   camp.visible=camping&&homeOffset<7;pack.m.visible=packShadow.visible=camping&&homeOffset<7&&!worn;companion.m.visible=!outing||homeOffset<7;
   if(camping){
    tentGroup.position.set(-3.1-homeOffset,D.height(-3.1-homeOffset,-1.15,seed),-1.15);campPosition(fireGroup,objects.hearth.center,distance,seed);campPosition(bench,objects.bench,distance,seed);campPosition(stool,root.AcreCampLayout.point('rest'),distance,seed);campPosition(garden,objects.garden,distance,seed);campPosition(dock,root.AcreCampLayout.point('fish'),distance,seed);if(['rest','read'].includes(task?.action)&&['rest','read','sit','rise'].includes(pose)){stool.position.set(foot.x,foot.y,foot.z);stool.quaternion.copy(traveler.root.quaternion);stool.scale.setScalar(heroScale);rememberRigid(stool,foot);}else{stool.scale.setScalar(1);stool.quaternion.setFromAxisAngle(new T.Vector3(0,1,0),.3);}
    if(homePose?.room==='foyer'&&homePose.action==='cook')fireGroup.position.set(-3.45,1.36,-.45);
    const progress=task?.phase==='arrive'?Math.min(1,task.elapsed/3.2):r.state==='packing'&&task?.phase==='work'?Math.max(.03,1-(s.timer||0)/4):1;tentGroup.scale.set(1,heroes.ready?1:Math.max(.04,progress),1);
    // The established camp provides shelter; bedding remains dependent on owned kit.
    bed.visible=!heroes.ready&&!!s.campKit?.tools.includes('bedroll');tent.material.opacity=1;tent.material.transparent=false;
    if(pose==='sleep'){tent.material.opacity=.38;tent.material.transparent=true;tent.material.depthWrite=false;}else tent.material.depthWrite=true;
    cottage.update(pose,nightMix);
    fireGroup.visible=!!s.campKit?.tools.includes('flint');if(heroes.pot&&!adaptedPot){adaptedPot=heroes.pot;fireGroup.add(adaptedPot);adaptedPot.position.set(0,.36,0);}pot.visible=!!s.campKit?.tools.includes('pot')&&!adaptedPot;if(adaptedPot)adaptedPot.visible=!!s.campKit?.tools.includes('pot');garden.visible=s.campSite?.kind!=='shelter'&&(s.plots?.length||0)>0;dock.visible=!!s.campSite?.water;
    flame.scale.y=.43+(s.reducedMotion?0:Math.sin(time*10)*.05);coal.scale.y=.3+(s.reducedMotion?0:Math.sin(time*7)*.03);fireLight.intensity=nightMix?1.7:1;
    const pp=D.placedPack(seed);packFoot=pp;refresh(pack,gearSignature,g=>root.AcreRenderer.pack(g,32,30,v.gear||{}));setBillboard(pack,pp,50,64);putShadow(packShadow,pp,.8);
   }
   ladle.visible=bowl.visible=camping&&['cook','roast','fire'].includes(pose)&&!!s.campKit?.tools.includes('flint');
   if(ladle.visible){const hand=traveler.socket(),tip=new T.Vector3(fireGroup.position.x+Math.sin(actionClock*2.3)*.055,fireGroup.position.y+.52,fireGroup.position.z+Math.cos(actionClock*2.3)*.055);ladle.position.copy(hand).add(tip).multiplyScalar(.5);const direction=tip.clone().sub(hand);ladle.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),direction.clone().normalize());ladle.scale.set(.018,direction.length(),.018);bowl.position.copy(tip);rememberRigid(ladle,foot);rememberRigid(bowl,foot);}
   cookSteam.visible=camping&&pose==='cook'&&!!s.campKit?.tools.includes('pot');for(let i=0;i<cookSteam.children.length;i++){const m=cookSteam.children[i];m.position.y=.7+((time*.18+i*.13)%.45);m.position.x=Math.sin(time+i)*.035;}
   const fishSeq=root.AcreLifeDay?.fishing(task?.elapsed||0)||{reach:1,stage:'wait'};
   fishing.visible=line.visible=bobber.visible=camping&&pose==='fish'&&campWater&&!!s.campKit?.tools.includes('rod');catchFish.visible=fishing.visible&&fishSeq.stage==='land';
   const fishHand=root.AcreActor.socket({},'fish',actionClock);const sourceHand=traveler.socket();fishing.scale.setScalar(heroScale);
   fishing.position.copy(sourceHand);fishing.rotation.y=Math.atan2(water.position.x-sourceHand.x,water.position.z-sourceHand.z);rod.rotation.x=-.25+fishSeq.reach*1.4+(fishSeq.stage==='reel'?Math.sin(time*10)*.09:0);rod.position.set(0,.65*Math.cos(rod.rotation.x),.65*Math.sin(rod.rotation.x));
   // The taut line has two real world endpoints: rod tip and water/landed catch.
   rod.updateMatrix();fishing.updateMatrixWorld(true);const rodTip=rod.localToWorld(new T.Vector3(0,.5,0));
   const landing=new T.Vector3(sourceHand.x,Math.max(foot.y+.18,water.position.y+.03),sourceHand.z+.1),floatAt=landing.clone().lerp(new T.Vector3(water.position.x,water.position.y+.018,water.position.z),fishSeq.reach);if(fishSeq.stage==='bite')floatAt.y-=.06*(.5+.5*Math.sin(time*16));
   const rigidFrame=projection.frame(foot,curve),rigidQ=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(...rigidFrame.x),new T.Vector3(...rigidFrame.y),new T.Vector3(...rigidFrame.z))),rigidTip=rodTip.clone().sub(new T.Vector3(foot.x,foot.y,foot.z)).applyQuaternion(rigidQ).add(new T.Vector3(rigidFrame.anchor.x,rigidFrame.anchor.y,rigidFrame.anchor.z)),tipP={x:rigidTip.x,y:rigidTip.y,z:rigidTip.z},floatP=projection.project(floatAt,curve);line.position.set((tipP.x+floatP.x)/2,(tipP.y+floatP.y)/2,(tipP.z+floatP.z)/2);const lineVector=new T.Vector3(tipP.x-floatP.x,tipP.y-floatP.y,tipP.z-floatP.z);line.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),lineVector.clone().normalize());line.scale.set(.007,lineVector.length(),.007);bobber.position.set(floatP.x,floatP.y,floatP.z);bobber.scale.setScalar(.035);catchFish.position.copy(floatAt);catchFish.rotation.z=Math.sin(time*12)*.18;
   const petCycle=s.reducedMotion?0:(time%54)/54,petAngle=petCycle*6.283,petAt=camping?(pose==='pet'?{x:foot.x+.38,y:foot.y,z:foot.z+.28}:D.camp([190+Math.cos(petAngle)*72,163+Math.sin(petAngle)*12],seed)):L.diorama.expedition(lastDistance-.75,seed,terrainOrigin);petAt.z+=.3;petAt.y=D.height(petAt.x,petAt.z,seed);if(camping&&!s.reducedMotion&&petCycle>.72)petAt.y+=Math.max(0,Math.sin((petCycle-.72)/.28*Math.PI))*.28;
   refresh(companion,JSON.stringify([v.pet,Math.floor(time*4)]),g=>{root.AcreRenderer.pet(g,32,50,{...v.pet,behavior:petCycle>.72?'inspect':'walk'},s.reducedMotion?0:time);g.strokeStyle='#ad8168';g.lineWidth=1;g.strokeRect(39,32,4,4);g.fillStyle='#b7ece3';g.fillRect(40,33,2,2);});companion.m.scale.set(.756,.756,1);setBillboard(companion,petAt,50,64);
   journal.visible=camping&&pose==='read';if(journal.visible){journal.position.copy(traveler.root.localToWorld(new T.Vector3(0,.65,.28)));journal.quaternion.copy(traveler.root.quaternion);journal.scale.setScalar(heroScale);rememberRigid(journal,foot);}
   traveler.flash(s.phase==='battle'&&v.flash>0);
   weaponLight.visible=!!v.item?.light&&!camping;weaponLight.position.set(actorPos.x+.4,actorPos.y+1.1,actorPos.z+.2);weaponLight.color.set(v.item?.light?.color||'#aeddd4');
   reward.m.visible=!!v.reward;if(v.reward){refresh(reward,JSON.stringify(v.reward),g=>{if(v.reward.item)root.AcreRenderer.icon(g,v.reward.item);g.fillStyle=v.reward.color||'#e6d3a1';g.font='8px monospace';g.fillText('+'+(v.reward.item?'GEAR':'XP'),12,56);});const rp={x:actorPos.x+.8,y:actorPos.y+.8,z:actorPos.z};setBillboard(reward,rp,50,64);}
   if(heroes.ready&&!heroesAttached){heroesAttached=true;for(const m of legacyShelter)m.visible=false;tentGroup.add(heroes.house);
    const house=heroes.house,brass=mat('homesteadCopper','#ab7965'),iron=mat('homesteadIron','#292538'),aether=keep(new T.MeshBasicMaterial({color:'#8cded9'}));
    function conduit(a,b,r,m=brass){const pa=new T.Vector3(...a),pb=new T.Vector3(...b),d=pb.clone().sub(pa),o=mesh(cylinderGeo,m,house);o.position.copy(pa.add(pb).multiplyScalar(.5));o.scale.set(r,d.length(),r);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;}
    // Gothic greenhouse ribs echo the real roof, with an open entrance.
    for(const z of [-1.45,.1,1.5])for(const sign of [-1,1])conduit([sign*1.28,.2,z],[0,2.8,z],.025);
    conduit([0,2.8,-1.5],[0,2.8,1.55],.04);
    for(const x of [-.87,.87]){conduit([x,.22,1.65],[x,1.6,1.65],.035,iron);const lens=mesh(keep(new T.OctahedronGeometry(.11)),aether,house);lens.position.set(x,1.42,1.68);box(house,[x,1.59,1.68],[.22,.045,.16],brass);}
    const roseRim=mesh(keep(new T.TorusGeometry(.27,.035,6,16)),brass,house);roseRim.position.set(0,1.92,1.57);
    const rose=mesh(keep(new T.CircleGeometry(.24,12)),keep(new T.MeshBasicMaterial({color:'#efb975',side:T.DoubleSide})),house);rose.position.set(0,1.92,1.565);
    for(const a of [0,Math.PI/3,-Math.PI/3]){const bar=box(house,[0,1.92,1.59],[.025,.48,.025],iron);bar.rotation.z=a;}
    const hearthGlow=new T.PointLight('#ef9b58',1.4,3.5,2);hearthGlow.position.set(0,1.5,1.8);house.add(hearthGlow);
    // A little clockwork chimney and copper weather vane, not extra interactive stations.
    conduit([-.7,1.7,-.6],[-.7,3,-.6],.10,iron);for(const y of [2.2,2.7,3]){const ring=mesh(keep(new T.TorusGeometry(.12,.024,4,8)),brass,house);ring.rotation.x=Math.PI/2;ring.position.set(-.7,y,-.6);}
    conduit([0,2.8,.3],[0,3.12,.3],.02);box(house,[.12,3.12,.3],[.32,.07,.035],brass);
    scene.add(heroes.sword);for(let i=0;i<4;i++){const tag=box(heroes.sword,[-.09-i*.055,-.03-i*.012,.025],[.04,.085,.028],mat('swordCharm'+i,'#b8c97b'));tag.visible=false;swordCharms.push(tag);}}
   if(heroesAttached){
    const inside=camping&&(pose==='sleep'||viewMode==='inspect');heroes.house.traverse(o=>{if(o.isMesh){if(o.name.startsWith('Roof_')){o.material.transparent=inside;o.material.opacity=inside?.13:1;o.material.depthWrite=!inside;}if(o.name.startsWith('Bed_'))o.visible=!!s.campKit?.tools.includes('bedroll');}});
    heroes.sword.visible=swordType;swordCharms.forEach((tag,i)=>{tag.visible=!!v.item?.attachments?.[i];if(tag.visible)tag.material.color.set({ember:'#ef9e61',frost:'#8ed1e5',larder:'#b8c97b'}[v.item.attachments[i]]||'#d6b879');});
    if(swordType&&lastSwordTint!==v.item.color){lastSwordTint=v.item.color;heroes.sword.traverse(o=>{if(o.isMesh&&o.material.name==='Blade_steel')o.material.color.set(v.item.color||'#a9c1c5');});}
    swordItem=swordType?(s.gear?.weapon||s.equipped||v.item?.id):null;
    swordHeld=swordType&&(s.phase==='battle'||!['cook','fire','roast','tend','weave','unpack','packing','pet','fish','sleep','sit','rest'].includes(pose));
    const grip=root.AcreActor.socket(v.item||{},pose,actionClock);const sign=facingLeft?-1:1;
    const local=swordHeld?new T.Vector3(sign*grip.x*.025,(-32-grip.y)*.025,.085):new T.Vector3(-sign*.22,.25,-.12);
    local.copy(swordHeld?traveler.socket():traveler.backSocket());heroes.sword.position.copy(local);heroes.sword.quaternion.copy(traveler.root.quaternion).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),swordHeld?-grip.angle*sign:2.7));
    heroes.sword.scale.setScalar(heroScale*(v.item.visual==='short-blade'?.7:1));swordSocket=local.toArray();
   }
   reference.update({time,span:controls.mode==='glance'?Math.max(20,span):span*.8,night:nightMix,enabled:referenceActive,displayScale,pondActivity:fishing.visible?{x:floatAt.x,z:floatAt.z}:null,reduced:s.reducedMotion,weather:s.worldClock?root.AcreWorldClock.weather(s.worldClock,r.seed||s.routeId):null,room:new URLSearchParams(location.search).has('companion')&&controls.goal==='world'?null:homePose?.room,repair:s.homeRepairV1?.feeder});
   if(referenceActive){tentGroup.visible=false;bench.visible=garden.visible=dock.visible=false;water.position.set(3.5,.43,1.65);water.visible=false;if(woodlandStump)woodlandStump.visible=false;}else tentGroup.visible=true;
   atmosphere.update({seed,time,reduced:s.reducedMotion,span,weather:s.worldClock?root.AcreWorldClock.weather(s.worldClock,r.seed||s.routeId):null,foot,homeOffset,camping,layeredClouds:referenceActive});
   shore.update({seed,offset:homeOffset,water:water.position,time,span,eligible:water.visible&&!referenceActive});
   environment.update({time,reduced:s.reducedMotion,seed,origin:terrainOrigin,foot,walk,water:campWater?{x:water.position.x,y:water.position.y,z:water.position.z}:null,fish:fishing.visible,span,homeOffset,memory:s.environmentMemoryV1,region:r.seed||s.routeId||'road',day:s.worldClock?root.AcreWorldClock.date(s.worldClock).absoluteDay:0,weather:s.worldClock?root.AcreWorldClock.weather(s.worldClock,r.seed||s.routeId):null,room:homePose?.room,repair:s.homeRepairV1?.feeder});
   for(const [k,m] of Object.entries(mats))if(k.startsWith("canopy")&&!m.userData.wind){environment.windMaterial(m);m.userData.wind=true;}
   lastHeldId=v.item?.id??null;charm.userData.itemId=lastHeldId;charm.visible=v.item?.visual==='charm';if(charm.visible){charm.position.copy(['attack','ready','block','walk'].includes(pose)?traveler.socket():traveler.backSocket());charm.quaternion.copy(traveler.root.quaternion);charm.scale.setScalar(heroScale);charmRing.material.color.set(v.item.color||'#79c986');rememberRigid(charm,foot);}
   held.m.visible=!!v.item&&v.item.visual!=='charm'&&!swordType&&!['fish','cook','sleep','fire','tend','pet','unpack'].includes(pose);if(held.m.visible){refresh(held,JSON.stringify(v.item),g=>root.AcreRenderer.weapon(g,48,70,v.item));held.m.quaternion.copy(traveler.root.quaternion);held.m.scale.setScalar(2.4*heroScale);const hp=traveler.socket();const off=new T.Vector3(0,.55*heroScale,0).applyQuaternion(held.m.quaternion);held.m.position.copy(hp).add(off);rememberRigid(held.m,foot);}
   if(heroes.stump&&!woodlandStump){woodlandStump=heroes.stump;scene.add(woodlandStump);}if(woodlandStump){const x=-1.7-homeOffset,z=.9;woodlandStump.position.set(x,D.height(x,z,seed),z);woodlandStump.visible=camping&&homeOffset<7;rememberRigid(woodlandStump,{x,y:woodlandStump.position.y,z});}
   fireLight.position.set(0,.5,0);
   for(const obj of [tentGroup,fireGroup,bench,stool,garden,dock,pack.m,companion.m,enemy.m,reward.m])rememberRigid(obj,{x:obj.position.x,y:obj.position.y,z:obj.position.z});
   // Actor + equipped blade share the FOOT frame, not their centre's curved projection.
   rememberRigid(actorVoxels,foot);rememberRigid(traveler.root,foot);rememberRigid(weaponLight,foot);if(heroesAttached)rememberRigid(heroes.sword,foot);
   for(const obj of [actorShadow,enemyShadow,packShadow])rememberRigid(obj,{x:obj.position.x,y:obj.position.y,z:obj.position.z});
   rememberRigid(fishing,foot);rememberRigid(catchFish,foot);
   // Line and float endpoints were already projected; never bend twice.
   for(const obj of [line,bobber])rememberRigid(obj,{x:obj.position.x,y:obj.position.y,z:obj.position.z});
   if(referenceActive&&woodlandStump)woodlandStump.visible=false;
   const manual=[line,bobber].map(obj=>[obj,obj.position.clone(),obj.quaternion.clone()]);bendRigid();for(const [obj,p,q]of manual){obj.position.copy(p);obj.quaternion.copy(q);}
   scene.traverse(o=>{if(o.material&&![stars,moon,clouds,mountains].includes(o)){for(const m of [].concat(o.material))if(!m.userData.acreRigid)projection.install(m,curveUniform);o.frustumCulled=false;}});
   if(new URLSearchParams(location.search).has('overlay')){scene.background=null;stars.visible=moon.visible=clouds.visible=false;renderer.setClearColor(0,0);}
   if(referenceActive)fireLight.intensity*=displayScale*displayScale;scene.scale.setScalar(1);fitTraveler();updateInstruments();haunted.render({width:canvas.width,height:canvas.height,scale:heroScale,displayScale:1,pose,charm,direct:controls.mode!=='glance'});costs.push(performance.now()-start);if(costs.length>1800)costs.shift();
  }
  let fitBounds=null,lastBoundsAt=-1,lastFitPose=null,frameFit={};
  function visibleBounds(objects){const bounds=new T.Box3(),p=new T.Vector3();for(const rootObj of objects){if(!rootObj?.visible)continue;rootObj.updateMatrixWorld(true);rootObj.traverse(o=>{if(!o.isMesh)return;let at=o;while(at){if(!at.visible)return;at=at.parent;}const a=o.geometry.attributes.position,step=1;for(let i=0;i<a.count;i+=step){p.fromBufferAttribute(a,i);if(o.isSkinnedMesh)o.applyBoneTransform(i,p);bounds.expandByPoint(p.applyMatrix4(o.matrixWorld));}});}return bounds;}
  function projectBounds(bounds){if(!bounds||bounds.isEmpty())return {left:0,right:0,top:0,bottom:0,width:0,height:0};const xs=[],ys=[];for(const x of [bounds.min.x,bounds.max.x])for(const y of [bounds.min.y,bounds.max.y])for(const z of [bounds.min.z,bounds.max.z]){const p=new T.Vector3(x,y,z).project(camera);xs.push((p.x+1)*canvas.width/2);ys.push((1-p.y)*canvas.height/2);}const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);return{left,right,top,bottom,width:right-left,height:bottom-top};}
  function actorPixels(){scene.updateMatrixWorld(true);return projectBounds(visibleBounds([traveler.root,heroes.sword?.visible?heroes.sword:null,charm.visible?charm:null,fishing.visible?fishing:null]));}
  function fitTraveler(){scene.updateMatrixWorld(true);if(!foot)return;
   if(performance.now()-lastBoundsAt>100||!fitBounds||lastFitPose!==currentPose){lastFitPose=currentPose;fitBounds=visibleBounds([traveler.root,heroes.sword?.visible?heroes.sword:null,charm.visible?charm:null,fishing.visible?fishing:null]).expandByScalar(controls.goal==='traveler'?.35:.12);lastBoundsAt=performance.now();}
   const margin=12,aspect=canvas.width/canvas.height;let before=projectBounds(fitBounds),actualSpan=camera.top-camera.bottom;
   // Both goals retain the actor when optical magnification would otherwise crop it.
   if(before.left<margin||before.right>canvas.width-margin||before.top<margin||before.bottom>canvas.height-margin){
    const center=fitBounds.getCenter(new T.Vector3()),offset=camera.position.clone().sub(cameraFocus);let need=Math.max(before.width/(canvas.width-2*margin),before.height/(canvas.height-2*margin),1);
    if(controls.goal==='world'){const islandCenter=new T.Vector3(0,-1.2,0);center.lerp(islandCenter,.35);need=Math.max(need,1.06);}
    actualSpan=Math.max(actualSpan*need,controls.goal==='world'?Math.abs(center.x)*1.1+8:2.2);
    camera.position.copy(center).add(offset);camera.lookAt(center);camera.left=-actualSpan*aspect/2;camera.right=actualSpan*aspect/2;camera.top=actualSpan/2;camera.bottom=-actualSpan/2;camera.updateProjectionMatrix();camera.updateMatrixWorld();
   }
   frameFit={goal:controls.goal,margin,requestedSpan:viewSpan,actualSpan,bounds:projectBounds(fitBounds),rigidWorld:true};
  }
  let lastInstrumentKey='';
  const uiAnchorNames=['pack','journey','home','center','instruments'];
  const instrumentRig=new T.Group();instrumentRig.name='IslandInstruments';scene.add(instrumentRig);
  const brass=mat('instrumentBrass','#b88950'),darkMetal=mat('instrumentInset','#253139'),arms=[];
  const anchorPositions=[[-5,-1.0,4.2],[-7,1.3,2],[-2.2,-2.3,4.1],[2.0,-2.4,3.5],[0,-3.8,2.1]];
  anchorPositions.forEach((p,i)=>{const pivot=new T.Group();pivot.position.set(...p);instrumentRig.add(pivot);const arm=box(pivot,[0,-.33,.20],[.07,.66,.07],brass);arm.rotation.x=-.5;const joint=mesh(keep(new T.SphereGeometry(.11,8,6)),brass,pivot);const plaque=box(pivot,[0,-.65,.36],[.42,.24,.08],darkMetal);arms.push({pivot,plaque,anchor:new T.Vector3(...p)});});
  function updateInstruments(){instrumentRig.visible=referenceActive&&document.body.classList.contains('instruments-open');const map={},margin=18;for(let i=0;i<arms.length;i++){const {plaque,pivot}=arms[i];pivot.rotation.y=bodyYaw*.05;const p=plaque.getWorldPosition(new T.Vector3()).project(camera);map[uiAnchorNames[i]]={x:(p.x+1)*canvas.width/2,y:(1-p.y)*canvas.height/2,world:plaque.getWorldPosition(new T.Vector3()).toArray()};}
   const key=[canvas.width,canvas.height,referenceActive,controls.goal,...Object.values(map).flatMap(a=>[Math.round(a.x*2),Math.round(a.y*2)])].join('|');if(canvas.id==='view'&&key!==lastInstrumentKey){lastInstrumentKey=key;root.dispatchEvent(new CustomEvent('acre-instrument-anchors',{detail:{anchors:map,visible:referenceActive,goal:controls.goal}}));}
  }
  function globePixels(){const pts=[];if(referenceActive){scene.updateMatrixWorld(true);scene.getObjectByName('ReferenceLivingIsland')?.traverse(o=>{if(!o.isMesh||!o.name.startsWith('terrain__'))return;const a=o.geometry.attributes.position;for(let i=0;i<a.count;i+=3)pts.push(o.localToWorld(new T.Vector3(a.getX(i),a.getY(i),a.getZ(i))).project(camera));});}else chunks.get(0)?.group.traverse(o=>{if(o.name!=='source-terrain'&&!o.userData.globeSurface)return;const a=o.geometry.attributes.position;for(let i=0;i<a.count;i+=3){const p=projection.project({x:a.getX(i),y:a.getY(i),z:a.getZ(i)},curve);pts.push(new T.Vector3(p.x,p.y,p.z).multiplyScalar(displayScale).project(camera));}});const ys=pts.map(p=>(1-p.y)*canvas.height/2),xs=pts.map(p=>(p.x+1)*canvas.width/2);return{height:Math.max(...ys)-Math.min(...ys),width:Math.max(...xs)-Math.min(...xs),top:Math.min(...ys),bottom:Math.max(...ys)};}
  const notice=document.createElement('div');notice.textContent='Graphics recovering · progress safe';notice.style.cssText='position:absolute;top:28px;left:8px;padding:5px;background:#192f39;color:#edddb9;font:11px system-ui;pointer-events:none;z-index:3';notice.hidden=true;canvas.parentElement?.append(notice);
  let observer=null;
  function resize(w,h){if(disposed)return;w=Math.max(1,Math.round(w||460));h=Math.max(1,Math.round(h||180));if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false);const shadowSize=w>1000?2048:1024;if(sunlight.shadow.mapSize.x!==shadowSize){sunlight.shadow.mapSize.set(shadowSize,shadowSize);sunlight.shadow.map?.dispose();sunlight.shadow.map=null;}}
  resize(460,180);if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(entries=>{const r=entries[0].contentRect;resize(r.width,r.height);});observer.observe(canvas);}
  function onLost(e){e.preventDefault();lost=true;notice.hidden=false;canvas.setAttribute('aria-label','Graphics interrupted; game progress continues safely');}
  function onRestored(){lost=false;notice.hidden=true;actor.key=enemy.key=pack.key=companion.key=voxelKey='';lastRenderStamp=0;}
  let drag=null;canvas.style.touchAction='none';canvas.tabIndex=0;canvas.title='Drag to orbit · Shift/middle drag to pan · wheel to zoom · arrows to orbit · Home to follow';
  const wheel=e=>{e.preventDefault();controls.wheel(e.deltaY*(e.deltaMode===1?16:1));};
  const down=e=>{if(e.button!==0&&e.button!==1)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,pan:e.shiftKey||e.button===1};canvas.setPointerCapture?.(e.pointerId);};
  const move=e=>{if(!drag||drag.id!==e.pointerId)return;if(drag.pan)controls.drag(e.clientX-drag.x,e.clientY-drag.y,viewSpan,canvas.clientHeight);else controls.rotate(e.clientX-drag.x,e.clientY-drag.y);drag.x=e.clientX;drag.y=e.clientY;};
  const up=e=>{if(drag?.id===e.pointerId){drag=null;if(canvas.hasPointerCapture?.(e.pointerId))canvas.releasePointerCapture(e.pointerId);}};
  const recenter=()=>controls.recenter(),keyInput=e=>{if(e.key==='Home'||e.key==='0'){e.preventDefault();recenter();}else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();controls.rotate(e.key==='ArrowLeft'?-12:e.key==='ArrowRight'?12:0,e.key==='ArrowUp'?12:e.key==='ArrowDown'?-12:0);}else if(e.key==='+'||e.key==='=')controls.wheel(-100);else if(e.key==='-')controls.wheel(100);};
  const listeners=[['wheel',wheel,{passive:false}],['pointerdown',down],['pointermove',move],['pointerup',up],['pointercancel',up],['dblclick',recenter],['keydown',keyInput]];for(const args of listeners)canvas.addEventListener(...args);
  canvas.addEventListener('webglcontextlost',onLost);canvas.addEventListener('webglcontextrestored',onRestored);
  const percentile=(a,p)=>a.length?a.slice().sort((a,b)=>a-b)[Math.floor((a.length-1)*p)]:0;
  function snapshotHome(){return {x:-3.1+(lastDistance||0),z:-1.15,seed:lastSeed};}
  return {render,resize,metrics:()=>({backend:'Three.js r180 WebGL2',frames:frameCount,intervalP50:percentile(intervals,.5),intervalP95:percentile(intervals,.95),missedFrameShare:intervals.length?intervals.filter(n=>n>50).length/intervals.length:0,cpuP95:percentile(costs,.95),chunks:chunks.size,view:viewMode,drawCalls:haunted.metrics().calls,triangles:haunted.metrics().triangles,programs:renderer.info.programs?.length||0,textures:renderer.info.memory.textures,geometries:renderer.info.memory.geometries,lost}),inspect:()=>({framing:frameFit,cameraGoal:controls.goal,instrumentAnchors:arms.map(a=>a.plaque.getWorldPosition(new T.Vector3()).toArray()),actorPixels:actorPixels(),bodyPixels:projectBounds(visibleBounds([traveler.root])),globePixels:globePixels(),heroScale,displayScale,rigFacing:bodyYaw,rigJoints:traveler.joints(),avatar:traveler.metrics(),presentation:haunted.metrics(),seat:{height:.42,dimensions:[.52,.42,.46],position:stool.position.toArray(),scale:stool.scale.x},held:{legacyPlane:held.m.visible,charm:charm.visible,item:lastHeldId},environment:environment.metrics(),atmosphere:atmosphere.metrics(),shore:referenceActive?{visible:true,eligible:campWater,outlet:{x:4.5,z:4.9},waterLevel:.43}:shore.metrics(),homeOffset,homeAnchor:snapshotHome(),distance:lastDistance,view:viewMode,span:viewSpan,gaitDistance:walkDistance,campWater,activity:{pose:currentPose,fishingStage:root.AcreLifeDay?.fishing(lastTimeTask||0).stage,fire:fireGroup.position.toArray(),pot:adaptedPot?.visible||pot.visible,fish:fishing.visible,water:water.position.toArray(),bobber:bobber.position.toArray()},curvature:curve,projectedFoot:foot?projection.project(foot,curve):null,origin:terrainOrigin,streamSegments:[...stream.keys()],referenceIsland:reference.metrics(),homeLife:lastHomePose,heroAssets:{ready:heroes.ready,stumpReady:!!woodlandStump,error:heroes.error,swordItem,swordHeld,swordSocket},orbit:controls.orbit,pan:controls.pan,zoom:controls.zoom,foot,packFoot,surface:foot?D.height(foot.x,foot.z,lastSeed):null,worldObject:'local-diorama:'+lastSeed,camera:camera.position.toArray(),camp:camp.visible,actor:actor.m.position.toArray(),pack:pack.m.position.toArray(),fire:fireGroup.position.toArray(),tent:tentGroup.position.toArray(),seed:lastSeed}),context:()=>renderer.getContext(),recenter(){controls.recenter();},setCameraGoal(goal){return controls.setGoal(goal);},toggleClose(){viewMode=controls.cycle();return viewMode;},dispose(){disposed=true;for(const args of listeners)canvas.removeEventListener(...args);notice.remove();observer?.disconnect();canvas.removeEventListener('webglcontextlost',onLost);canvas.removeEventListener('webglcontextrestored',onRestored);for(const ch of chunks.values())ch.dispose();for(const resource of resources)resource.dispose();actorVoxels.dispose();traveler.dispose();haunted.dispose();environment.dispose();shore.dispose();atmosphere.dispose();heroes.dispose();reference.dispose();for(const ch of stream.values()){scene.remove(ch.group);for(const m of ch.meshes)m.dispose();}renderer.dispose();}};
 }
 root.AcreWorldView={create};
})(globalThis);
