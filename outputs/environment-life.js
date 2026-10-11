/* Bounded visual environmental memory. Source coordinates, no saved rewards/state. */
export function createEnvironment(T,{L,D,keep,scene,mat}){
 const wind={value:0},calm={value:1},foot={value:new T.Vector3(999,999,999)},gust={value:new T.Vector2(.8,.35)};
 function windMaterial(m,grass=false){m.onBeforeCompile=shader=>{shader.uniforms.acreWind=wind;shader.uniforms.acreCalm=calm;shader.uniforms.acreFoot=foot;shader.uniforms.acreGust=gust;shader.vertexShader='uniform float acreWind; uniform float acreCalm; uniform vec3 acreFoot; uniform vec2 acreGust;\n'+shader.vertexShader;shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 vec3 wbase=position;
 #ifdef USE_INSTANCING
 wbase=(instanceMatrix*vec4(position,1.)).xyz;
 #endif
 float phase=dot(wbase.xz,vec2(1.7,.9));float bend=sin(acreWind*1.6+phase)*.035+sin(acreWind*.47+phase*.3)*.04;
 transformed.xz+=acreGust*bend*acreCalm*${grass?'max(0.,position.y)*2.':'max(0.,position.y)*.4'};
 ${grass?'float press=1.-smoothstep(.12,.55,distance(wbase.xz,acreFoot.xz));transformed.y*=1.-press*.7;transformed.x+=press*position.y*.25;':''}`);};m.customProgramCacheKey=()=>grass?'acre-grass-gust-v1':'acre-leaf-gust-v1';return m;}
 const blade=keep(new T.BufferGeometry());blade.setAttribute('position',new T.Float32BufferAttribute([-.11,0,0,.11,0,0,.04,.52,.02,.11,0,0,.025,1,.08,.04,.52,.02],3));blade.computeVertexNormals();
 const grassMat=windMaterial(keep(new T.MeshLambertMaterial({color:'#9cb95f',side:T.DoubleSide})),true),grass=new T.InstancedMesh(blade,grassMat,1500);scene.add(grass);grass.frustumCulled=false;let seedLast=null,originLast=null,grassTotal=0;
 const shadowTex=document.createElement('canvas');shadowTex.width=shadowTex.height=64;const g=shadowTex.getContext('2d'),gradient=g.createRadialGradient(32,32,3,32,32,31);gradient.addColorStop(0,'#092b27aa');gradient.addColorStop(1,'#092b2700');g.fillStyle=gradient;g.fillRect(0,0,64,64);const tx=keep(new T.CanvasTexture(shadowTex)),aoMat=keep(new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,side:T.DoubleSide})),ao=new T.InstancedMesh(keep(new T.PlaneGeometry(1,1)),aoMat,6);scene.add(ao);ao.frustumCulled=false;
 const dust=new T.InstancedMesh(keep(new T.IcosahedronGeometry(.025,0)),keep(new T.MeshBasicMaterial({color:'#d7c18a',transparent:true,opacity:.6,depthWrite:false})),32);scene.add(dust);dust.frustumCulled=false;
 const marks=[],o=new T.Object3D();let last=null,walked=0,clock=0;
 const rings=new T.InstancedMesh(keep(new T.RingGeometry(.92,1,32)),keep(new T.MeshBasicMaterial({color:'#c4e9c3',transparent:true,opacity:.45,depthWrite:false,side:T.DoubleSide})),4);scene.add(rings);rings.frustumCulled=false;
 function update({time,reduced,seed,origin,foot:p,walk,water,fish,span,homeOffset}){
  wind.value=time;calm.value=reduced?0:1;foot.value.set(p.x,p.y,p.z);clock=time;
  if(seed!==seedLast||Math.abs(origin-(originLast||0))>.35){seedLast=seed;originLast=origin;let n=0;for(let i=0;i<1500;i++){const x=L.hash(seed+'gx'+i)*12-6,z=L.hash(seed+'gz'+i)*7.4-3.7;if(!D.contains(x,z,seed)||Math.abs(z-L.path(x+origin,seed).z)<.35||Math.hypot((x+homeOffset-2.1)/1.88,(z+2.4)/1.25)<1||Math.hypot((x+homeOffset+3.1)/1.8,(z+1.15)/1.9)<1)continue;o.position.set(x,D.height(x,z,seed)+.01,z);o.rotation.set(0,L.hash(seed+'ga'+i)*6.28,0);const size=.12+L.hash('gs'+i)*.19;o.scale.set(size,size,size);o.updateMatrix();grass.setMatrixAt(n,o.matrix);grass.setColorAt(n,new T.Color().setHSL(.19+L.hash(i)*.07,.35,.28+L.hash('gc'+i)*.22));n++;}grassTotal=n;grass.count=n;grass.instanceMatrix.needsUpdate=true;if(grass.instanceColor)grass.instanceColor.needsUpdate=true;
   [[-5,-2.5,1.6],[-3.5,-3.05,1.4],[4.8,-2.4,1.1],[-3.1,-1.15,2],[0,0,.7],[2.1,-2.4,1.2]].forEach(([x,z,s],i)=>{x-=homeOffset;o.position.set(x,D.height(x,z,seed)+.028,z);o.rotation.set(-Math.PI/2,0,0);o.scale.set(s,s,1);o.updateMatrix();ao.setMatrixAt(i,o.matrix);});ao.instanceMatrix.needsUpdate=true;
  }
  grass.count=Math.floor(grassTotal*Math.max(0,Math.min(1,(16-span)/12)));grass.visible=grass.count>0;ao.visible=homeOffset<7;
  const source={x:p.x+origin,z:p.z};if(last&&walk){walked+=Math.hypot(source.x-last.x,source.z-last.z);if(walked>.18){walked=0;marks.push({x:source.x,z:source.z,t:time});if(marks.length>16)marks.shift();}}last=source;
  let n=0;for(const m of marks){const age=time-m.t;if(age<0||age>2)continue;for(let k=0;k<2;k++){const x=m.x-origin+(k-.5)*age*.1,z=m.z+Math.sin(k*4)*age*.07;o.position.set(x,D.height(x,z,seed)+.04+age*.13,z);o.rotation.set(0,0,0);o.scale.setScalar(Math.max(0,1-age/2));o.updateMatrix();dust.setMatrixAt(n++,o.matrix);}}dust.count=n;dust.visible=!reduced;dust.instanceMatrix.needsUpdate=true;
  rings.visible=!!water&&homeOffset<7;for(let i=0;i<4;i++){const f=reduced?.3:((time*.35+i*.24)%1),r=.12+f*.7;o.position.set(water?.x||0,(water?.y||0)+.012,water?.z||0);o.rotation.set(-Math.PI/2,0,0);o.scale.set(r,fish?r:.7*r,1);o.updateMatrix();rings.setMatrixAt(i,o.matrix);}rings.instanceMatrix.needsUpdate=true;
 }
 return{update,windMaterial,metrics:()=>({grass:grass.count,footfallTraces:marks.length,traceLimit:16,wind:wind.value,decorativeMotion:calm.value>0}),dispose(){grass.dispose();ao.dispose();dust.dispose();rings.dispose();}};
}
