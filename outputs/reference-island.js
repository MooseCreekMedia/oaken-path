/* Original Blender-authored P1.3 home. Display only; no timers/save writes/rewards. */
import {GLTFLoader} from './vendor/GLTFLoader.js';
export function createReferenceIsland(T,{scene,keep}){
 const root=new T.Group();root.name='ReferenceLivingIsland';scene.add(root);let ready=false,error=null,nodes=[],wind=[],water=[],glows=[],sails=[],lights=[],clock=0;
 const height=(x,z)=>.48+.08*Math.sin(x*.7)+.045*Math.cos(z*1.3);
 const promise=new GLTFLoader().loadAsync('/assets/reference/reference-island.glb').then(g=>{
  root.add(g.scene);g.scene.traverse(o=>{if(!o.isMesh)return;nodes.push(o);o.castShadow=!/water|glass|foam/.test(o.material.name);o.receiveShadow=true;keep(o.geometry);o.frustumCulled=false;
   for(const m of [].concat(o.material)){keep(m);if(m.map)keep(m.map);m.side=T.DoubleSide;m.userData.acreRigid=true;if(m.name==='glass'){m.transparent=true;m.opacity=.30;m.depthWrite=false;m.color.set('#d0c587');m.emissive.set('#d49b37');m.emissiveIntensity=.38;}if(m.name==='water'||m.name==='foam'){
    m.transparent=true;m.depthWrite=false;m.roughness=.18;m.metalness=.35;
    const t={value:0};m.userData.flow=t;water.push(m);m.onBeforeCompile=shader=>{shader.uniforms.oakenTime=t;shader.vertexShader='uniform float oakenTime;\n'+shader.vertexShader;shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.y+=sin(position.x*7.+position.z*11.+oakenTime*2.)*.013;transformed.x+=sin(position.y*9.-oakenTime*7.)*.018;');shader.fragmentShader='uniform float oakenTime;\n'+shader.fragmentShader;shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance += vec3(.08,.22,.29)*(0.5+0.5*sin(vViewPosition.y*18.+oakenTime*5.))*0.24;');};m.customProgramCacheKey=()=> 'p13-water-v1';
   }if(m.emissiveIntensity>0&&/amber|cyan/.test(m.name))glows.push(m);}
   if(o.name.startsWith('vegetation__'))wind.push({o,base:o.rotation.clone()});if(o.name.startsWith('windmill__'))sails.push(o);
  });
  // Bounded actual illumination: warm porch/tree/tower/undercroft + cyan core.
  for(const [p,c,i,r]of [[[ -1,2,.7],'#ffb14f',5,6],[[0,2.3,-1.8],'#ffb14f',6,5],[[-5,2,.1],'#ffbb50',5,5],[[6,2,-.4],'#ffb24a',4,4],[[-3,-1.8,4],'#ffa13a',5,4],[[0,-4.8,.8],'#40cfff',7,5]]){const l=new T.PointLight(c,i,r,2);l.position.set(...p);root.add(l);lights.push(l);}ready=true;
 }).catch(e=>error=String(e.message||e));
 // Sparse separate sky elements; no reference photograph/painted starfield.
 const sky=new T.Group();sky.name='ReferenceCelestialLayers';scene.add(sky);
 const moon=new T.Mesh(keep(new T.SphereGeometry(1.2,24,16)),keep(new T.MeshLambertMaterial({color:'#b5b4d5'})));moon.position.set(8,4.5,-5);sky.add(moon);
 const starGeo=keep(new T.BufferGeometry()),a=[];for(let i=0;i<140;i++){const q=Math.sin(i*91.31)*43758.54,f=q-Math.floor(q),q2=Math.sin(i*39.13)*7358.54,f2=q2-Math.floor(q2);a.push((f-.5)*50,-2+f2*10,-12-f*12);}starGeo.setAttribute('position',new T.Float32BufferAttribute(a,3));const stars=new T.Points(starGeo,keep(new T.PointsMaterial({color:'#bfd7ff',size:.045,transparent:true,opacity:.8})));sky.add(stars);
 const smokeGeo=keep(new T.IcosahedronGeometry(1,1)),smokeMat=keep(new T.MeshLambertMaterial({color:'#9da2b0',transparent:true,opacity:.20,depthWrite:false})),smoke=new T.InstancedMesh(smokeGeo,smokeMat,12);smoke.frustumCulled=false;root.add(smoke);const dummy=new T.Object3D();let last={};
 function update({time,span,night,enabled,displayScale=1,reduced,weather}){
  root.visible=ready&&enabled;sky.scale.setScalar(1/displayScale);sky.visible=enabled&&!new URLSearchParams(location.search).has('overlay');moon.visible=stars.visible=!!night;clock=reduced?0:time;
  for(const m of water)m.userData.flow.value=clock;
  for(const {o,base}of wind){o.rotation.copy(base);if(!reduced)o.rotation.z=Math.sin(time*.8)*.003;}
  // Sails were authored with their world pivot; keep geometry grounded while turning.
  for(const o of sails){if(!o.userData.centered){o.geometry.translate(-6,-3.1,.4);o.position.set(6,3.1,-.4);o.userData.centered=true;}o.rotation.z=reduced?0:time*.17;}
  glows.forEach((m,i)=>m.emissiveIntensity=(m.name==='cyan'?2.3:1.8)*(night?1:.38)*(reduced?1:1+.035*Math.sin(time*(2.1+i*.13)+i)));
  lights.forEach((l,i)=>l.intensity=(i===5?7:5)*(night?1:.18)*displayScale*displayScale*(reduced?1:1+.025*Math.sin(time*3+i)));
  const far=span>19;nodes.forEach(o=>{o.visible=!(far&&/^(vegetation__(flower|whiteflower|purple)|fences__|lanterns__|paths__)/.test(o.name));});
  smoke.visible=!far;for(let i=0;i<12;i++){const t=((clock*.22+i/12)%1);dummy.position.set(-.3+t*(weather?.wind||.35)*2,5.3+t*2.2,-2.9+t*.35);dummy.scale.setScalar(.08+t*.32);dummy.updateMatrix();smoke.setMatrixAt(i,dummy.matrix);}smoke.instanceMatrix.needsUpdate=true;
  last={ready,error,meshes:nodes.length,lights:lights.length,waterMaterials:water.length,windMeshes:wind.length,far,source:'original Blender reference-island.blend',surfaceVersion:1};
 }
 return{root,promise,height,update,metrics:()=>last,get ready(){return ready;},dispose(){root.removeFromParent();sky.removeFromParent();smoke.dispose();}};
}
