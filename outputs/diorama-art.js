/* Original authored woodland material/geometry kit. No simulation or persistence. */
(function(root){'use strict';
 function create(h){const {T,L,D,keep,mat,box,mesh,boxGeo,sphereGeo,cylinderGeo,texture}=h;
 const rounded=keep(new T.IcosahedronGeometry(1,2)),springGeo=keep(new T.CircleGeometry(.23,16));
 const wood=mat('carvedTimber','#715037'),bark=mat('roughBark','#5c4434'),moss=mat('softMoss','#61783d'),stone=mat('splitStone','#93938b');
 function painted(kind){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle=kind==='stone'?'#a6a49a':kind==='earth'?'#8e795f':kind==='roof'?'#738074':'#b29570';g.fillRect(0,0,128,128);
 for(let i=0;i<900;i++){const x=L.hash(kind+'x'+i)*128,y=L.hash(kind+'y'+i)*128;g.fillStyle=i%3===0?'#e2cba166':i%3===1?'#362c2644':'#74815b55';g.fillRect(x,y,kind==='stone'?2+L.hash(i)*9:1,kind==='wood'?8+L.hash(i)*35:2);}
 if(kind==='roof'){for(let y=0;y<128;y+=16){g.fillStyle='#293a3d88';g.fillRect(0,y,128,2);for(let x=(y%32?8:0);x<128;x+=16){g.fillRect(x,y,1,16);g.fillStyle='#a4a685';g.fillRect(x+2,y+2,12,1);g.fillStyle='#293a3d88';}}}
 if(kind==='stone'){for(let y=0;y<128;y+=27){g.fillStyle='#464d4e88';g.fillRect(0,y,128,2);for(let x=(y%2?10:0);x<128;x+=35)g.fillRect(x,y,2,27);}}
 if(kind==='earth'){for(let y=0;y<128;y+=4){g.strokeStyle=y%8?'#443f3433':'#dec79744';g.beginPath();g.moveTo(0,y);for(let x=0;x<=128;x+=4)g.lineTo(x,y+Math.sin(x*.09+y)*2);g.stroke();}}
 const tx=texture(c);tx.wrapS=tx.wrapT=T.RepeatWrapping;return tx;}
 const rockMap=painted('stone'),timberMap=painted('wood'),roofMap=painted('roof');wood.map=timberMap;stone.map=rockMap;for(const [name,color]of [['soilside','#a17a53'],['rockside','#656c76'],['deepstone','#53627d'],['rootstone','#344964']]){const sediment=painted('earth');const m=mat(name,color,{map:sediment,vertexColors:true});m.map=sediment;m.vertexColors=true;}
 const roof=mat('slateRoof','#8e9c8f',{map:roofMap,side:T.DoubleSide}),warm=keep(new T.MeshBasicMaterial({color:'#ffd190'})),glass=mat('greenhouseGlass','#8cced0',{transparent:true,opacity:.3,depthWrite:false,side:T.DoubleSide});
 function beam(parent,a,b,r,material=wood){const p=new T.Vector3(...a),q=new T.Vector3(...b),d=q.clone().sub(p),m=mesh(cylinderGeo,material,parent);m.position.copy(p.add(q).multiplyScalar(.5));m.scale.set(r,d.length(),r);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m;}
 function instances(parent,geo,material,rows){const m=new T.InstancedMesh(geo,material,rows.length),o=new T.Object3D();rows.forEach((p,i)=>{o.position.set(...p.at);o.scale.set(...p.size);o.rotation.set(...(p.rot||[0,0,0]));o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.instanceMatrix.needsUpdate=true;parent.add(m);return m;}
 function batch(parent,exclude=new Set()){parent.updateMatrixWorld(true);const inv=parent.matrixWorld.clone().invert(),groups=new Map(),remove=[];
 parent.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||exclude.has(m)||m.parent!==parent||Array.isArray(m.material))return;const transform=inv.clone().multiply(m.matrixWorld),g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(transform);let rows=groups.get(m.material);if(!rows)groups.set(m.material,rows=[]);rows.push(g);remove.push(m);});
 for(const m of remove)parent.remove(m);const owned=[];for(const [material,rows]of groups){const geo=new T.BufferGeometry();for(const key of ['position','normal','uv']){if(!rows.every(g=>g.attributes[key]))continue;const values=rows.flatMap(g=>Array.from(g.attributes[key].array));geo.setAttribute(key,new T.Float32BufferAttribute(values,rows[0].attributes[key].itemSize));}rows.forEach(g=>g.dispose());mesh(geo,material,parent);owned.push(geo);}return()=>owned.forEach(g=>g.dispose());}
 function landscape(parent,seed){const extra=new T.Group();parent.add(extra);const owned=[];const rows=[],roots=[],tufts=[],ferns=[],blossoms=[];
 // Broken offset stone courses; individual rounded slabs break the smooth cone.
 for(let layer=0;layer<5;layer++)for(let i=0;i<44;i++){const a=(i+.5*(layer%2))/44*Math.PI*2,p=D.rim(a,seed,1-layer*.13),n=L.hash(seed+'ledge'+i+layer);rows.push({at:[p.x,-.25-layer*.73+n*.14,p.z],size:[.35+n*.3,.18+n*.16,.28+n*.2],rot:[n*.2,-a,n*.15]});if(layer<2&&i%3===0)tufts.push({at:[p.x,-layer*.7,p.z],size:[.3,.07,.24]});}
 owned.push(instances(extra,rounded,stone,rows),instances(extra,rounded,moss,tufts));
 for(let i=0;i<28;i++){const a=i/28*Math.PI*2,p=D.rim(a,seed,.97);const start=[p.x,D.height(p.x,p.z,seed)-.1,p.z],mid=[p.x*.94,-.65-L.hash(i)*.4,p.z*.95],end=[p.x*.82,-1.4-L.hash(i+'r')*.8,p.z*.9];beam(extra,start,mid,.026,bark);beam(extra,mid,end,.018,bark);if(i%2===0)beam(extra,mid,[end[0]+.3,end[1]-.3,end[2]-.15],.012,bark);}
 // Original oak silhouettes: crooked load-bearing branches, flattened leaf sprays.
 const leafGeo=keep(new T.BufferGeometry());leafGeo.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.45,.35,.12,0,1,0,0,0,0,0,1,0,.45,.35,.12],3));leafGeo.computeVertexNormals();
 for(const [x,z,scale] of [[-5,-2.5,1.15],[-3.5,-3.05,.95],[4.8,-2.4,.8]]){const y=D.height(x,z,seed);beam(extra,[x,y,z],[x+.18,y+1.8*scale,z+.1],.12*scale,bark);for(let j=0;j<5;j++){const a=j*2.4,end=[x+Math.cos(a)*.65*scale,y+(1.6+j*.13)*scale,z+Math.sin(a)*.5*scale];beam(extra,[x+.1,y+1.2*scale,z],end,.045*scale,bark);const core=mesh(rounded,mat('canopyCore','#547735'),extra);core.position.set(...end);core.rotation.set(a*.1,a,j*.3);core.scale.set((.42+j*.02)*scale,.24*scale,.42*scale);for(let k=0;k<28;k++){const phase=k*2.399,n=L.hash(seed+'leaf'+j+k),leaf=mesh(leafGeo,mat('canopy'+k%4,['#426a37','#6b8e40','#a4ad56','#3c6238'][k%4],{side:T.DoubleSide}),extra);leaf.position.set(end[0]+Math.sin(phase)*.75*n*scale,end[1]+Math.cos(phase)*.4*scale,end[2]+Math.cos(phase)*.7*n*scale);leaf.rotation.set(-.7+n*.9,phase,.4-n*.8);leaf.scale.set(.35*scale,.45*scale,.35*scale);}}}
 for(let i=0;i<180;i++){const a=L.hash(seed+'fern'+i)*Math.PI*2,p=D.rim(a,seed,.72+L.hash(i+'fl')*.23),y=D.height(p.x,p.z,seed);ferns.push({at:[p.x,y+.08,p.z],size:[.05,.16,.02],rot:[.15,i,.4]});if(i%3===0)blossoms.push({at:[p.x+.03,y+.18,p.z],size:[.07,.035,.06]});}
 owned.push(instances(extra,boxGeo,moss,ferns),instances(extra,rounded,mat('wildflower','#f2cba2'),blossoms));
 // Hill ruin, timber fence and pond footbridge have grounded supports.
 for(let i=0;i<7;i++){const x=-1.7+i*.3,z=-3.6,y=D.height(x,z,seed);box(extra,[x,y+.16,z],[.28,.3+(i%3)*.16,.23],stone);if(i<6)box(extra,[x,y+.39,z],[.3,.06,.27],moss);}
 for(let i=0;i<7;i++){const x=3.7+i*.35,z=1.8,y=D.height(x,z,seed);beam(extra,[x,y,z],[x,y+.48,z],.025);if(i<6){beam(extra,[x,y+.35,z],[x+.35,D.height(x+.35,z,seed)+.35,z],.018);}}
 for(let i=0;i<9;i++)box(extra,[.7+i*.17,Math.max(D.height(.7+i*.17,-2.75,seed)+.06,D.height(2.1,-2.4,seed)+.13),-2.75],[.15,.07,.48],wood);
 // Narrow falling ribbon, with transparent strands and cheap moving foam.
 const cascade=new T.Group();extra.add(cascade);const rim=D.rim(.45,seed);cascade.position.set(rim.x,D.height(rim.x,rim.z,seed)-.08,rim.z);for(let i=0;i<4;i++){const m=box(cascade,[(i-1.5)*.055,-1.25,0],[.045,2.5,.025],mat('cascade'+i,i%2?'#a8ded8':'#5ea8ac',{transparent:true,opacity:.62,emissive:'#30676d',emissiveIntensity:.25}));m.rotation.z=(i-1.5)*.02;}
 const spring=mesh(springGeo,mat('spring','#80c3c4'),cascade);spring.rotation.x=-Math.PI/2;spring.position.set(0,.04,-.12);
 const foam=mesh(rounded,mat('foam','#cbe8db',{transparent:true,opacity:.65}),cascade);foam.position.y=-2.5;foam.scale.set(.24,.08,.17);
 const release=batch(extra);
 return{update(t,calm){cascade.children.forEach((m,i)=>{if(i<4)m.scale.y=2.5+(calm?0:Math.sin(t*3+i)*.08)});},dispose(){release();for(const m of owned)m.dispose();}};
 }
 function shelter(parent){const shell=new T.Group();parent.add(shell);
 // The physical Waytent receives authored timber/slate skin, not a new building reward.
 for(const x of [-.72,.72])for(const z of [-.48,.48])box(shell,[x,.1,z],[.22,.2,.22],stone);
 for(let i=0;i<8;i++)box(shell,[-.7+i*.2,.16,.08],[.18,.055,1.1],wood);
 for(const side of [-1,1]){const m=box(shell,[side*.42,.74,0],[.04,1.42,1.26],roof);m.rotation.z=side*.62;for(const z of [-.64,.64])beam(shell,[side*.82,.18,z],[0,1.35,z],.035);}
 beam(shell,[0,1.35,-.66],[0,1.35,.66],.055);for(const x of [-.56,.56])box(shell,[x,.48,-.54],[.25,.65,.04],wood);
 box(shell,[0,.63,-.55],[.8,.92,.04],mat('interior','#4b3c32'));
 const window=mesh(keep(new T.CircleGeometry(.18,20)),warm,shell);window.position.set(0,1.01,.57);beam(shell,[-.19,1.01,.59],[.19,1.01,.59],.014);beam(shell,[0,.82,.59],[0,1.2,.59],.014);
 // Bed remains the owned bedroll; interior shelf/cup are camping presentation.
 box(shell,[.49,.42,.02],[.24,.06,.65],wood);for(let i=0;i<3;i++)box(shell,[.49,.51,-.16+i*.14],[.12,.16,.08],mat('book'+i,['#769c99','#b78b62','#817893'][i]));
 box(shell,[.55,1.04,-.3],[.13,.6,.13],stone);box(shell,[.55,1.36,-.3],[.22,.07,.22],stone);
 // Side greenhouse hint is a small removable glazed lean-to.
 for(const z of [-.48,0,.48]){beam(shell,[.81,.18,z],[1.12,.83,z],.018);beam(shell,[1.12,.83,z],[.65,1.12,z],.018);}
 const pane=box(shell,[1,.54,0],[.015,.68,1],glass);pane.rotation.z=.43;
 for(let i=0;i<3;i++){const pot=mesh(cylinderGeo,mat('clay','#b57451'),shell);pot.position.set(.97,.25,-.3+i*.3);pot.scale.set(.07,.12,.07);const herb=mesh(rounded,moss,shell);herb.position.set(.97,.36,-.3+i*.3);herb.scale.set(.1,.12,.1);}
 const glow=new T.PointLight('#ffc585',.5,2.3,2);glow.position.set(0,.75,.4);shell.add(glow);
 const release=batch(shell);keep({dispose:release});
 return {shell,update(pose,night){glow.intensity=night?.8:.4;for(const m of shell.children)if(m.material===roof){m.material.transparent=pose==='sleep';m.material.opacity=pose==='sleep'?.22:1;m.material.depthWrite=pose!=='sleep';}}};
 }
 return{landscape,shelter};}
 root.AcreDioramaArt={create};
})(globalThis);
