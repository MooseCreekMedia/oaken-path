/* Quaternius adapted game-embedded avatar. Never owns simulation or save writes. */
import {GLTFLoader} from './vendor/GLTFLoader.js';
import {createTraveler as createFallback} from './traveler-rig.js';
export function createTraveler(T,keep){
 const fallback=createFallback(T,keep),root=new T.Group();root.add(fallback.root);let model=null,mixer=null,clips={},bones={},ready=false,error=null,disposed=false,current='',lod=1,owned=[],socketBone=null,lastStyle='',bind={};
 const flash={value:0},clock={value:0},detail={value:1},materials=[];let pack=null,seatError=null,contactError=null,coatReady=false,coatError=null,coatMaterials=[],lastCoatStyle='';
 new GLTFLoader().load(new URL('./assets/hero/quaternius-traveler.glb',import.meta.url).href,g=>{
  if(disposed)return;model=g.scene;root.add(model);model.name='SkinnedOakenTraveler';
  const variants=new Map(),remove=[];const meshRows=n=>{const a=[];n.traverse(o=>{if(o.isMesh)a.push(o);});return a;};model.traverse(o=>{if(/^LOD[01]_/.test(o.name)){const key=o.name.slice(5);if(!variants.has(key))variants.set(key,[]);variants.get(key)[Number(o.name[3])]=meshRows(o).map(m=>m.geometry);remove.push(o);}});remove.forEach(o=>o.parent.remove(o));
  for(const [key,rows]of variants){const n=model.getObjectByName(key);if(!n)continue;meshRows(n).forEach((o,i)=>{o.userData.role=key;o.userData.lods=[rows[0]?.[i]||o.geometry,rows[1]?.[i]||o.geometry,o.geometry];});}
  model.traverse(o=>{if(o.isBone){bones[o.name]=o;bind[o.name]=o.quaternion.clone();}if(o.isMesh){o.frustumCulled=false;owned.push(o);o.userData.role ||=o.name;o.userData.lods||=[o.geometry,o.geometry,o.geometry];for(const old of [].concat(o.material)){const mat=new T.MeshLambertMaterial({map:old.map,color:'#ffffff',side:T.FrontSide});mat.name=old.name;mat.color.copy(old.color);const farColor={value:new T.Color(o.userData.role.includes('Hair')?'#4c3928':/Skin|Eyes/.test(o.userData.role)?'#c49c79':o.userData.role.includes('Feet')?'#533e2f':'#526653')};mat.userData.acreRigid=true;mat.userData.acreAvatar=true;mat.onBeforeCompile=shader=>{shader.uniforms.oakenFlash=flash;shader.uniforms.oakenDetail=detail;shader.uniforms.oakenFar=farColor;shader.fragmentShader='uniform float oakenFlash;uniform float oakenDetail;uniform vec3 oakenFar;\n'+shader.fragmentShader;shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#ifdef USE_MAP
 vec4 texelColor=texture2D(map,vMapUv);diffuseColor*=mix(vec4(oakenFar,1.),texelColor,oakenDetail);
 #endif`);shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,floor(outgoingLight*12.+.5)/12.,.35)+diffuseColor.rgb*.18+vec3(.2,.12,.08)*oakenFlash;\n#include <opaque_fragment>');};mat.customProgramCacheKey=()=> 'oaken-ink-skin-v3';if(mat.map){mat.map.magFilter=T.NearestFilter;mat.map.minFilter=T.LinearMipmapLinearFilter;}materials.push(mat);keep(mat);o.material=mat;}}});
  mixer=new T.AnimationMixer(model);clips=Object.fromEntries(g.animations.map(c=>[c.name,mixer.clipAction(c)]));
  // Bind-pose bounds include imported authoring offsets; calibrate the actual animated rig.
  clips.Idle_No_Loop?.reset().play();mixer.setTime(0);root.updateMatrixWorld(true);
  const head=root.worldToLocal(bones.Head.getWorldPosition(new T.Vector3())),pelvis=root.worldToLocal(bones.pelvis.getWorldPosition(new T.Vector3())),torso=head.distanceTo(pelvis);model.scale.setScalar(.50/torso);model.position.y=0;
  // Original silhouette kit is base clothing, never an owned armor reward.
  const ink=keep(new T.MeshBasicMaterial({color:'#3c384d',side:T.DoubleSide})),copper=keep(new T.MeshBasicMaterial({color:'#b38165'})),lining=keep(new T.MeshBasicMaterial({color:'#744357',side:T.DoubleSide}));
  function attach(bone,geo,material,position,scale){const m=new T.Mesh(keep(geo),material);bones[bone].add(m);m.position.set(...position);m.scale.set(...scale.map(v=>v/model.scale.x));m.userData.acreRigid=true;material.userData.acreRigid=true;return m;}
  // Split coat tails on the pelvis: small panels leave knees and hands legible.
  for(const sign of [-1,1]){const tail=attach('pelvis',new T.BoxGeometry(1,1,1),ink,[sign*.11/model.scale.x,-.14/model.scale.x,-.08/model.scale.x],[.20,.42,.07]);tail.rotation.z=sign*.13;tail.name='OriginalSplitCoat';const seam=attach('pelvis',new T.BoxGeometry(1,1,1),lining,[sign*.18/model.scale.x,-.14/model.scale.x,-.035/model.scale.x],[.025,.40,.012]);seam.rotation.z=sign*.13;seam.name='OriginalSplitCoat';}
  const collar=attach('spine_03',new T.CylinderGeometry(1,1,1,8,1,true),ink,[0,.13/model.scale.x,0],[.22,.14,.20]);collar.name='OriginalHighCollar';
  const pin=attach('spine_03',new T.OctahedronGeometry(1),copper,[.14/model.scale.x,.03/model.scale.x,.16/model.scale.x],[.025,.04,.025]);pin.name='CopperCoatClasp';
  new GLTFLoader().load(new URL('./assets/reference/traveler-coat.glb?v=studio-art-1',import.meta.url).href,c=>{if(disposed)return;const coat=c.scene;coat.name='BlenderAuthoredTravelCoat';coat.scale.setScalar(1/model.scale.x);coat.traverse(o=>{if(!o.isMesh)return;keep(o.geometry);o.frustumCulled=false;const old=o.material;const m=keep(new T.MeshLambertMaterial({color:old.color,side:T.DoubleSide}));m.userData.acreRigid=true;m.name=old.name;o.material=m;coatMaterials.push(m);});bones.pelvis.add(coat);bones.pelvis.traverse(o=>{if(o.name==='OriginalSplitCoat')o.visible=false;});coatReady=true;},undefined,e=>{coatError=String(e.message||e);});
  socketBone=bones.hand_r;ready=true;fallback.root.visible=false;
  pack=fallback.root.getObjectByName('pack')?.clone();if(pack&&bones.spine_03){bones.spine_03.add(pack);pack.position.set(0,.03,-.16/model.scale.x);pack.scale.setScalar(1/model.scale.x);}
 },undefined,e=>{error=String(e.message||e);});
 function reach(side,target,pole,leg=false){
  const u=bones[(leg?'thigh_':'upperarm_')+side],f=bones[(leg?'calf_':'lowerarm_')+side],h=bones[(leg?'foot_':'hand_')+side];if(!u||!f||!h)return;
  const a=u.getWorldPosition(new T.Vector3()),b=f.getWorldPosition(new T.Vector3()),c=h.getWorldPosition(new T.Vector3()),l=a.distanceTo(b),m=b.distanceTo(c),v=target.clone().sub(a),d=Math.max(.001,Math.min(v.length(),l+m-.001));v.normalize();const x=(l*l-m*m+d*d)/(2*d),y=Math.sqrt(Math.max(0,l*l-x*x)),p=pole.clone().sub(a);p.addScaledVector(v,-p.dot(v)).normalize();const elbow=a.clone().addScaledVector(v,x).addScaledVector(p,y);
  function aim(bone,child,at){const start=bone.getWorldPosition(new T.Vector3()),dir=child.getWorldPosition(new T.Vector3()).sub(start).normalize(),next=at.clone().sub(start).normalize(),q=new T.Quaternion().setFromUnitVectors(dir,next).multiply(bone.getWorldQuaternion(new T.Quaternion()));bone.quaternion.copy(bone.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(q));root.updateMatrixWorld(true);}
  aim(u,f,elbow);aim(f,h,target);
 }
 function update(p){fallback.update(p);if(!ready)return;const {pose,t,gear,appearance,worn,fish,span=5.2,calm}=p;lod=span>12?0:span>3?1:2;detail.value=Math.max(0,Math.min(1,(15-span)/9));clock.value=t;
  const name=pose==='walk'?'Walk_Carry_Loop':pose==='attack'?'Sword_Regular_Combo':pose==='tend'?'Farm_PlantSeed':pose==='cook'?'Consume':'Idle_No_Loop';if(current!==name){Object.values(clips).forEach(a=>a.stop());current=name;clips[name]?.reset().play();}mixer.setTime(t%(clips[name]?.getClip().duration||2));
  // Shared real skeleton with a small original action layer: elbows/hands reach toward the pond.
  if(pose==='fish'){
   root.updateMatrixWorld(true);const cast=fish?.stage==='cast',reel=fish?.stage==='reel';
   for(const side of ['l','r']){const sign=side==='r'?-1:1,goal=root.localToWorld(new T.Vector3(sign*.14,cast?.99:.82,(cast?.16:.32)+(reel?Math.sin(t*8)*.035:0)));reach(side,goal,root.localToWorld(new T.Vector3(sign*.4,.55,.05)));}
  }
  const seated=p.seat!==false&&['fire','rest','read','pet','roast','sit','rise'].includes(pose);const sitWeight=!seated?0:pose==='sit'?Math.min(1,t/.65):pose==='rise'?Math.max(0,1-t/.8):1;
  if(seated||pose==='sleep'){for(const side of ['l','r']){const thigh=bones['thigh_'+side],calf=bones['calf_'+side];if(thigh){thigh.quaternion.copy(bind[thigh.name]);thigh.rotateX(-1.2*(pose==='sleep'?1:sitWeight));}if(calf){calf.quaternion.copy(bind[calf.name]);calf.rotateX(1.35*(pose==='sleep'?1:sitWeight));}}model.position.y=-.3;}
  else model.position.y=0;
  if(pose==='sleep'){model.rotation.z=Math.PI/2;model.position.y=.18;model.position.x=.18;}else{model.rotation.z=0;model.position.x=0;}
  if(bones.Head)bones.Head.scale.setScalar(1.55);
  seatError=null;if(seated&&bones.pelvis){root.updateMatrixWorld(true);const pelvis=root.worldToLocal(bones.pelvis.getWorldPosition(new T.Vector3()));const target=.42+.065;model.position.y+= (target-pelvis.y)*sitWeight;root.updateMatrixWorld(true);seatError=Math.abs(root.worldToLocal(bones.pelvis.getWorldPosition(new T.Vector3())).y-target);if(sitWeight>.99)for(const side of ['l','r']){const sign=side==='r'?-1:1;reach(side,root.localToWorld(new T.Vector3(sign*.10,.06,.28)),root.localToWorld(new T.Vector3(sign*.13,.38,.56)),true);}}

  // Original activity overlay on the existing rig: both hands meet the same physical prop.
  if(['cook','fire','roast','maintain','weave','read','pet'].includes(pose)){
   root.updateMatrixWorld(true);
   for(const side of ['l','r']){const sign=side==='r'?-1:1,reading=pose==='read',stir=pose==='cook'||pose==='fire'||pose==='roast',phase=calm?0:Math.sin(t*(stir?2.3:1.1));
    const goal=root.localToWorld(new T.Vector3(sign*(reading?.16:.15)+(side==='r'&&stir?phase*.035:0),reading?.66:pose==='pet'?.53:.79,reading?.28:stir?.37:.23));
    const contact=p.contact?.[side==='r'?'right':'left'];reach(side,contact?new T.Vector3(...contact):goal,root.localToWorld(new T.Vector3(sign*.42,.5,.05)));
   }
  }
  const coatColor=gear?.outfit?.color||'#4b514d';if(coatReady&&coatColor!==lastCoatStyle){lastCoatStyle=coatColor;for(const m of coatMaterials)if(m.name==='CoatWool')m.color.set(coatColor);}
  const sig=JSON.stringify([gear,appearance]);if(sig!==lastStyle){lastStyle=sig;for(const o of owned){const role=o.userData.role;let tint=/Hair|Eyebrows/.test(role)?appearance?.hair:role==='FaceSkin'?appearance?.skin:/Body$|Arms$/.test(role)?(gear?.outfit?.color||'#4b514d'):role.includes('Legs')?'#383945':role.includes('Feet')?'#30252c':role.includes('Head_Hood')?gear?.head?.color:null;o.material.color.set(tint||'#ffffff');if(role==='FaceSkin'||/Hair|Eyebrows|Body$|Arms$|Legs|Feet/.test(role)){o.material.map=null;o.material.needsUpdate=true;}}}
  for(const o of owned){const n=o.userData.role;o.geometry=o.userData.lods[lod]||o.userData.lods[2];o.visible=!n.startsWith('Icosphere');if(/Arms_Bracer/.test(n))o.visible=!!gear?.outfit;if(/Acc_Pauldron/.test(n))o.visible=!!gear?.outfit;if(/Head_Hood/.test(n))o.visible=!!gear?.head&&gear.head.visual==='hood';/* Silhouette, belt/apron and beard persist across LOD. */}
  if(pack)pack.visible=!!worn;
  root.updateMatrixWorld(true);contactError=p.contact?.right&&bones.hand_r?bones.hand_r.getWorldPosition(new T.Vector3()).distanceTo(new T.Vector3(...p.contact.right)):null;for(const o of owned)if(o.isSkinnedMesh)o.skeleton.update();
 }
 return {root,update,socket(){root.updateMatrixWorld(true);return ready?socketBone.getWorldPosition(new T.Vector3()):fallback.socket();},flash(on){flash.value=on?1:0;},bounds:()=>new T.Box3().setFromObject(root),joints:()=>ready?Object.keys(bones):fallback.joints(),backSocket(){root.updateMatrixWorld(true);return ready?bones.spine_03.getWorldPosition(new T.Vector3()):root.localToWorld(new T.Vector3(0,.65,-.18));},metrics:()=>({ready,error,seatError,contactError,skinnedMeshes:owned.filter(o=>o.isSkinnedMesh).length,clip:current,lod,detail:detail.value,coatReady,coatError,garments:owned.filter(o=>/Body_Belt|Body$/.test(o.userData.role)).map(o=>({role:o.userData.role,visible:o.visible,vertices:o.geometry.attributes.position.count}))}),dispose(){disposed=true;mixer?.stopAllAction();fallback.dispose();for(const o of owned){o.geometry.dispose();o.material.map?.dispose();}}};
}
