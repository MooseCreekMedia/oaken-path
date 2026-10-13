/* Bounded lit depth particles. Original density painting; no sky photograph, save or timer owner. */
export function createLivingAir(T,{scene,camera,keep}){
 const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),data=g.createImageData(128,128);
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){const u=(x-64)/64,v=(y-64)/64,r=Math.hypot(u,v),n=.72+.12*Math.sin(x*.18+Math.sin(y*.11)*2)+.1*Math.cos(y*.23+x*.07)+.06*Math.sin(x*.54+y*.39),a=Math.pow(Math.max(0,1-r*r),2)*n;const k=(y*128+x)*4;data.data[k]=data.data[k+1]=data.data[k+2]=Math.round(255*a);data.data[k+3]=255;}g.putImageData(data,0,0);
 const map=keep(new T.CanvasTexture(c));map.minFilter=T.LinearFilter;
 const plane=keep(new T.PlaneGeometry(1,1));const material=opacity=>keep(new T.MeshStandardMaterial({color:'#afbec5',alphaMap:map,transparent:true,opacity,depthWrite:false,roughness:1,side:T.DoubleSide}));
 const smoke=new T.InstancedMesh(plane,material(.22),28),clouds=new T.InstancedMesh(plane,material(.15),32);smoke.name='LitCurlingChimneySmoke';clouds.name='LayeredDriftingCloudlets';for(const o of [smoke,clouds]){o.frustumCulled=false;o.renderOrder=2;scene.add(o);}const d=new T.Object3D();
 function update({time,wind=.35,night=0,reduced=false,enabled=true}){smoke.visible=clouds.visible=enabled;const t=reduced?30:time;
  for(let i=0;i<28;i++){const q=(t*.10+i/28)%1,a=q*5.4+i*.18;d.position.set(-3.45+q*q*(.7+wind*2)+Math.sin(a)*q*.28,5.40+q*3.0,-.45+Math.cos(a)*q*.25);d.quaternion.copy(camera.quaternion);d.rotateZ(Math.sin(a)*.45);d.scale.setScalar(.15+q*.85);d.updateMatrix();smoke.setMatrixAt(i,d.matrix);}smoke.instanceMatrix.needsUpdate=true;
  for(let i=0;i<32;i++){const cluster=Math.floor(i/4),a=cluster*2.39996,r=8.2+Math.sin(i)*1.3,drift=Math.sin(t*.018+cluster)*.7;d.position.set(Math.cos(a)*r+drift,-3.6+Math.sin(cluster*3)*1.4+Math.sin(t*.1+i)*.08,Math.sin(a)*r*.65+Math.sin(i*5)*.35);d.quaternion.copy(camera.quaternion);d.rotateZ(Math.sin(i)*.6+t*.006);d.scale.set(1.2+(i%4)*.30,.55+(i%3)*.18,1);d.updateMatrix();clouds.setMatrixAt(i,d.matrix);}clouds.instanceMatrix.needsUpdate=true;smoke.material.color.set(night?'#b6a6ac':'#c9d1c9');clouds.material.color.set(night?'#8793ad':'#cadbd3');
 }
 return{update,metrics:()=>({smokeParticles:28,cloudParticles:32,technique:'lit alpha-density layers in physical depth'}),dispose(){smoke.removeFromParent();clouds.removeFromParent();smoke.dispose();clouds.dispose();}};
}
