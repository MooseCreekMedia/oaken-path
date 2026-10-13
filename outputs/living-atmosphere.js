/* Original bounded display-only atmosphere. One owner supplies time/weather;
 * this module never ticks, writes storage, or changes resources. */
export function createAtmosphere(T,{D,L,keep,scene,mat}){
 const group=new T.Group();group.name='LivingAtmosphere';scene.add(group);
 const positions=new Float32Array(144*3),geo=keep(new T.BufferGeometry());geo.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));
 const drops=new T.Points(geo,keep(new T.PointsMaterial({color:'#a9c9db',size:.035,transparent:true,opacity:.48,depthWrite:false})));drops.frustumCulled=false;group.add(drops);
 const cloudGeo=keep(new T.SphereGeometry(1,12,6)),cloudMat=keep(new T.MeshLambertMaterial({color:'#8690b7',transparent:true,opacity:.13,depthWrite:false,depthTest:true})),clouds=new T.InstancedMesh(cloudGeo,cloudMat,12);clouds.frustumCulled=false;group.add(clouds);
 const lights=new T.InstancedMesh(keep(new T.SphereGeometry(.022,4,3)),keep(new T.MeshBasicMaterial({color:'#b8e9d0',transparent:true,opacity:.75,depthWrite:false})),12);lights.frustumCulled=false;group.add(lights);
 const o=new T.Object3D();let last={type:'clear',particles:0,clouds:0};
 function update({seed,time,reduced,span,weather,foot,homeOffset,camping,layeredClouds=false}){
  const wet=weather?.type==='rain'||weather?.type==='snow',snow=weather?.type==='snow';
  drops.visible=wet&&!reduced;drops.material.size=snow?.045:.022;drops.material.color.set(snow?'#d9e1df':'#86bdcb');drops.geometry.setDrawRange(0,snow?96:144);
  if(drops.visible){for(let i=0;i<144;i++){const a=i*3,x=L.hash(seed+'wx'+i)*10-5,z=L.hash(seed+'wz'+i)*6-3,fall=(time*(snow?.28:1.7)+L.hash(i+'rain')*5)%5;positions[a]=x+Math.sin(time*.25+i)*.1;positions[a+1]=D.height(x,z,seed)+4.5-fall;positions[a+2]=z;}geo.attributes.position.needsUpdate=true;}
  clouds.visible=span>8&&!layeredClouds;clouds.count=weather?.type==='cloudy'||wet?12:6;
  for(let i=0;i<12;i++){const x=(i%4)*2.6-4.2+(reduced?0:Math.sin(time*.025+i)*.3),z=-9-Math.floor(i/4)*2.0;o.position.set(x,-9.8-Math.floor(i/4)*1.2,z);o.scale.set(2.2,.40,1.3);o.rotation.set(0,0,0);o.updateMatrix();clouds.setMatrixAt(i,o.matrix);}clouds.instanceMatrix.needsUpdate=true;
  lights.visible=camping&&span<14;for(let i=0;i<12;i++){const t=reduced?i:time*.12+i,x=Math.sin(t*.71+i)*3.6-homeOffset,z=Math.cos(t*.51+i)*2.2;o.position.set(x,D.height(x,z,seed)+.2+(Math.sin(t)+1)*.25,z);o.scale.setScalar(.5+(Math.sin(t*2)+1)*.25);o.updateMatrix();lights.setMatrixAt(i,o.matrix);}lights.instanceMatrix.needsUpdate=true;
  last={type:weather?.type||'clear',particles:drops.visible?(snow?96:144):0,clouds:clouds.visible?clouds.count:0,fireflies:lights.visible?12:0};
 }
 return{update,metrics:()=>last,dispose(){drops.removeFromParent();clouds.dispose();lights.dispose();group.removeFromParent();}};
}
