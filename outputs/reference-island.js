/* Original Blender-authored P1.3 home. Display only; no timers/save writes/rewards. */
import {GLTFLoader} from './vendor/GLTFLoader.js';
export function createReferenceIsland(T,{scene,keep}){
 const root=new T.Group();root.name='ReferenceLivingIsland';scene.add(root);let ready=false,error=null,nodes=[],wind=[],water=[],glows=[],sails=[],lights=[],clock=0;
 const height=(x,z)=>.48+.08*Math.sin(x*.7)+.045*Math.cos(z*1.3);
 const promise=new GLTFLoader().loadAsync('/assets/reference/reference-island.glb?v=p15-image-locked-1').then(g=>{
  root.add(g.scene);g.scene.traverse(o=>{if(!o.isMesh)return;nodes.push(o);o.castShadow=!/water|glass|foam/.test(o.material.name);o.receiveShadow=true;keep(o.geometry);o.frustumCulled=false;
   for(const m of [].concat(o.material)){keep(m);if(m.map)keep(m.map);m.side=T.DoubleSide;m.userData.acreRigid=true;if(m.name==='glass'){m.transparent=true;m.opacity=.18;m.depthWrite=false;m.color.set('#a7c5bb');m.emissive.set('#b08039');m.emissiveIntensity=.08;m.roughness=.16;}if(m.name==='glassHoney'){m.transparent=true;m.opacity=.28;m.depthWrite=false;}if(m.name==='water'||m.name==='foam'){
    m.transparent=true;m.depthWrite=false;m.roughness=.18;m.metalness=.35;if(m.name==='foam'){m.color.set('#80cee9');m.emissive.set('#2c8eb8');m.emissiveIntensity=.30;m.opacity=.68;}
    const t={value:0};m.userData.flow=t;water.push(m);m.onBeforeCompile=shader=>{shader.uniforms.oakenTime=t;shader.vertexShader='uniform float oakenTime;varying vec3 oakenSurface;\n'+shader.vertexShader;shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n oakenSurface=position;transformed.y+=sin(position.x*7.+position.z*11.+oakenTime*2.)*.013;transformed.x+=sin(position.y*9.-oakenTime*7.)*.018;');shader.fragmentShader='uniform float oakenTime;varying vec3 oakenSurface;\n'+shader.fragmentShader;shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n diffuseColor.rgb*=.80+.20*sin(oakenSurface.x*47.+sin(oakenSurface.y*1.4-oakenTime*5.));diffuseColor.a*=.85+.15*sin(oakenSurface.y*9.-oakenTime*8.);totalEmissiveRadiance += vec3(.08,.22,.29)*(0.5+0.5*sin(vViewPosition.y*18.+oakenTime*5.))*0.24;');};m.customProgramCacheKey=()=> 'p14-water-v3';
   }if(m.emissiveIntensity>0&&/amber|cyan/.test(m.name))glows.push(m);}
   if(o.name.startsWith('vegetation__'))wind.push({o,base:o.rotation.clone()});if(o.name.startsWith('windmill__'))sails.push(o);
  });
  // Bounded actual illumination: warm porch/tree/tower/undercroft + cyan core.
  for(const [p,c,i,r]of [[[ -1,2,.7],'#ffb14f',5,6],[[0,2.3,-1.8],'#ffb14f',6,5],[[-5,2,.1],'#ffbb50',5,5],[[6,2,-.4],'#ffb24a',4,4],[[-3,-1.8,4],'#ffa13a',5,4],[[0,-4.8,1.45],'#40cfff',7,5]]){const l=new T.PointLight(c,i,r,2);l.position.set(...p);root.add(l);lights.push(l);}ready=true;
 }).catch(e=>error=String(e.message||e));
 // Sparse separate sky elements; no reference photograph/painted starfield.
 const sky=new T.Group();sky.name='ReferenceCelestialLayers';scene.add(sky);
 // Original crater painting on a real moon sphere, never reference-image pixels.
 const plate=document.createElement('canvas');plate.width=plate.height=128;const pc=plate.getContext('2d');pc.fillStyle='#969bb9';pc.fillRect(0,0,128,128);for(let i=0;i<95;i++){const x=(Math.sin(i*43.7)*43758.54%1+1)%1*128,y=(Math.sin(i*17.9)*7358.51%1+1)%1*128,r=2+(i%7);pc.fillStyle=i%3?'#697493':'#b6b2c0';pc.beginPath();pc.ellipse(x,y,r,r*.7,0,0,6.29);pc.fill();pc.strokeStyle='#c6bfc4';pc.lineWidth=1;pc.stroke();}const moonMap=keep(new T.CanvasTexture(plate));moonMap.colorSpace=T.SRGBColorSpace;
 const moon=new T.Mesh(keep(new T.SphereGeometry(1.35,32,24)),keep(new T.ShaderMaterial({uniforms:{plate:{value:moonMap}},vertexShader:'varying vec2 uv0;varying vec3 n0;void main(){uv0=uv;n0=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D plate;varying vec2 uv0;varying vec3 n0;void main(){float light=smoothstep(-.04,.25,dot(normalize(n0),normalize(vec3(.9,.2,-.35))));vec3 c=texture2D(plate,uv0).rgb;gl_FragColor=vec4(c*(vec3(.10,.16,.32)+vec3(1.,.68,.39)*light),1.);#include <colorspace_fragment>\n}'.replace(';#include',';\n#include')})));moon.position.set(8,4.0,-6);moon.rotation.y=.8;sky.add(moon);
 const starGeo=keep(new T.BufferGeometry()),a=[],colors=[];for(let i=0;i<1600;i++){const q=Math.sin(i*91.31)*43758.54,f=q-Math.floor(q),q2=Math.sin(i*39.13)*7358.54,f2=q2-Math.floor(q2);const sx=(f-.5)*50,sy=i%3===0?4+sx*.36+(f2-.5)*4:-5+f2*23;a.push(sx,sy,-12-f*20);const c=new T.Color(i%11===0?'#ffd39e':i%3===0?'#637fc2':'#a6b9e6');colors.push(c.r,c.g,c.b);}starGeo.setAttribute('position',new T.Float32BufferAttribute(a,3));starGeo.setAttribute('color',new T.Float32BufferAttribute(colors,3));const stars=new T.Points(starGeo,keep(new T.PointsMaterial({vertexColors:true,size:.07,transparent:true,opacity:.9,depthWrite:false})));sky.add(stars);
 const ripples=new T.InstancedMesh(keep(new T.TorusGeometry(1,.012,4,24)),keep(new T.MeshBasicMaterial({color:'#a4dce2',transparent:true,opacity:.42,depthWrite:false})),3);ripples.frustumCulled=false;root.add(ripples);
 const smokeGeo=keep(new T.IcosahedronGeometry(1,1)),smokeMat=keep(new T.MeshLambertMaterial({color:'#9da2b0',transparent:true,opacity:.20,depthWrite:false})),smoke=new T.InstancedMesh(smokeGeo,smokeMat,12);smoke.frustumCulled=false;root.add(smoke);const dummy=new T.Object3D();let last={};
 function update({time,span,night,enabled,displayScale=1,pondActivity,reduced,weather}){
  root.visible=ready&&enabled;sky.scale.setScalar(1/displayScale);sky.visible=enabled&&!new URLSearchParams(location.search).has('overlay');moon.visible=stars.visible=!!night;clock=reduced?0:time;
  for(const m of water)m.userData.flow.value=clock;
  ripples.visible=!!pondActivity&&span<19;for(let i=0;i<3;i++){const t=reduced?.3:((time*.55+i/3)%1);dummy.position.set(pondActivity?.x||3.5,.455,pondActivity?.z||1.65);dummy.rotation.set(-Math.PI/2,0,0);dummy.scale.setScalar(.07+t*.32);dummy.updateMatrix();ripples.setMatrixAt(i,dummy.matrix);}ripples.instanceMatrix.needsUpdate=true;dummy.rotation.set(0,0,0);
  for(const {o,base}of wind){o.rotation.copy(base);if(!reduced)o.rotation.z=Math.sin(time*.8)*.003;}
  // Sails were authored with their world pivot; keep geometry grounded while turning.
  for(const o of sails){if(!o.userData.centered){o.geometry.translate(-6,-3.1,.4);o.position.set(6,3.1,-.4);o.userData.centered=true;}o.rotation.z=reduced?0:time*.17;}
  glows.forEach((m,i)=>m.emissiveIntensity=(m.name==='cyan'?2.4:1.5)*(night?1:.38)*(reduced?1:1+.035*Math.sin(time*(2.1+i*.13)+i)));
  lights.forEach((l,i)=>l.intensity=(i===5?12:12)*(night?1:.18)*displayScale*displayScale*(reduced?1:1+.025*Math.sin(time*3+i)));
  const far=span>19;nodes.forEach(o=>{o.visible=!(far&&/^(vegetation__(flower|whiteflower|purple)|fences__|lanterns__|paths__)/.test(o.name));});
  smoke.visible=!far;for(let i=0;i<12;i++){const t=((clock*.22+i/12)%1);dummy.position.set(-.3+t*(weather?.wind||.35)*2,5.3+t*2.2,-2.9+t*.35);dummy.scale.setScalar(.08+t*.32);dummy.updateMatrix();smoke.setMatrixAt(i,dummy.matrix);}smoke.instanceMatrix.needsUpdate=true;
  last={ready,error,meshes:nodes.length,undercroftMeshes:nodes.filter(o=>o.name.startsWith('undercroft__')).length,fragmentMeshes:nodes.filter(o=>o.name.startsWith('fragments__')).length,lights:lights.length,waterMaterials:water.length,activityRipples:ripples.visible,windMeshes:wind.length,far,source:'original Blender reference-island.blend',surfaceVersion:2,artVersion:15};
 }
 return{root,promise,height,update,metrics:()=>last,get ready(){return ready;},dispose(){root.removeFromParent();sky.removeFromParent();smoke.dispose();}};
}
