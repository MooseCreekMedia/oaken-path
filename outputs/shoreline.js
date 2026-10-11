/* Original source-coordinate pond outlet: cosmetic geometry, no water/tool/reward grants. */
export function createShore(T,{D,L,keep,scene,mat}){
 const root=new T.Group();root.name='PondOutlet';scene.add(root);const stone=mat('shoreStone','#8c9381'),sand=mat('shoreSand','#b6ab7b'),water=mat('outletWater','#438f92',{transparent:true,opacity:.84,emissive:'#16454b',emissiveIntensity:.25,side:T.DoubleSide}),foam=mat('outletFoam','#d4e8d1',{transparent:true,opacity:.65,depthWrite:false});
 const canvas=document.createElement('canvas');canvas.width=32;canvas.height=64;const q=canvas.getContext('2d');q.fillStyle='#529da3';q.fillRect(0,0,32,64);for(let i=0;i<55;i++){q.fillStyle=i%3?'#9ad9d477':'#256c8588';q.fillRect(L.hash('wf'+i)*32,L.hash('wy'+i)*64,1+L.hash(i)*2,6+L.hash('wl'+i)*20);}const flowTexture=keep(new T.CanvasTexture(canvas));flowTexture.magFilter=T.NearestFilter;flowTexture.wrapS=flowTexture.wrapT=T.RepeatWrapping;water.map=flowTexture;
 const pads=new T.InstancedMesh(keep(new T.CircleGeometry(.105,7)),mat('lilyPad','#5d976d',{side:T.DoubleSide}),8);root.add(pads);
 const pebble=keep(new T.IcosahedronGeometry(1,1)),rocks=new T.InstancedMesh(pebble,stone,40),reeds=new T.InstancedMesh(keep(new T.CylinderGeometry(.007,.013,.5,4)),mat('shoreReed','#768247'),45);root.add(rocks,reeds);const o=new T.Object3D();let signature='';const stream=keep(new T.BufferGeometry()),fall=keep(new T.BufferGeometry());const flowing=new T.Mesh(stream,water),curtain=new T.Mesh(fall,water);root.add(flowing,curtain);const foamMesh=new T.InstancedMesh(pebble,foam,10);root.add(foamMesh);let end=null,level=0;
 function geo(g,points){g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setAttribute('uv',new T.Float32BufferAttribute(points.flatMap((v,i)=>i%3===0?[v*2,points[i+1]*.5+points[i+2]]:[]),2));g.computeVertexNormals();}
 function update({seed,offset,water:p,time,span,eligible}){
  root.visible=eligible&&offset<7;if(!root.visible)return;flowTexture.offset.y=-time*.19;const sig=seed+':'+offset+':'+p.y;
  if(sig!==signature){signature=sig;end=D.rim(-.42,seed);end.x-=offset;level=p.y;
   for(let i=0;i<40;i++){const a=i/40*Math.PI*2,x=p.x+Math.cos(a)*(1.69+L.hash(i)*.12),z=p.z+Math.sin(a)*(1.08+L.hash(i+'s')*.1);o.position.set(x,D.height(x,z,seed)+.015,z);o.rotation.set(0,i*.7,i*.09);o.scale.set(.13+L.hash(i)*.08,.08+L.hash('h'+i)*.07,.12);o.updateMatrix();rocks.setMatrixAt(i,o.matrix);}rocks.instanceMatrix.needsUpdate=true;
   for(let i=0;i<45;i++){const a=(i/45)*Math.PI*2,x=p.x+Math.cos(a)*1.86,z=p.z+Math.sin(a)*1.2;o.position.set(x,D.height(x,z,seed)+.14,z);o.rotation.set(.1*Math.sin(i),0,.15*Math.cos(i));o.scale.setScalar(.7+L.hash(i));o.updateMatrix();reeds.setMatrixAt(i,o.matrix);}reeds.instanceMatrix.needsUpdate=true;
   const points=[];for(let i=0;i<12;i++){const a=i/12,b=(i+1)/12;function at(t,side){return[p.x+1.1+(end.x-p.x-1.1)*t,level-.055*t,p.z+(end.z-p.z)*t+side*.115];}points.push(...at(a,-1),...at(b,1),...at(b,-1),...at(a,-1),...at(a,1),...at(b,1));}geo(stream,points);
   geo(fall,[end.x,level-.055,end.z-.12,end.x+.12,-2.8,end.z+.15,end.x+.12,-2.8,end.z-.15,end.x,level-.055,end.z-.12,end.x,level-.055,end.z+.12,end.x+.12,-2.8,end.z+.15]);
  }
  for(let i=0;i<8;i++){o.position.set(p.x+Math.sin(i*2.4)*.9,p.y+.014,p.z+Math.cos(i*2.4)*.65);o.rotation.set(-Math.PI/2,0,time*.005);o.scale.setScalar(.7+L.hash(i)*.7);o.updateMatrix();pads.setMatrixAt(i,o.matrix);}pads.instanceMatrix.needsUpdate=true;
  reeds.visible=span<13;
  for(let i=0;i<10;i++){const a=(time*.7+i*.1)%1;o.position.set(end.x+.1+(L.hash(i)-.5)*.12,level-.1-a*2.7,end.z+(L.hash(i+'f')-.5)*.22);o.scale.set(.055,.07+a*.03,.035);o.rotation.set(0,time,0);o.updateMatrix();foamMesh.setMatrixAt(i,o.matrix);}foamMesh.instanceMatrix.needsUpdate=true;foamMesh.visible=span<16;
 }
 return{update,metrics:()=>({visible:root.visible,outlet:end,waterLevel:level}),dispose(){rocks.dispose();reeds.dispose();pads.dispose();foamMesh.dispose();}};
}
