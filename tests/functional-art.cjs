const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const P=require('../outputs/world-projection.js'),L=require('../outputs/world-layout.js');
// No state mutation: pure projection and deterministic progressive terrain.
for(const c of [0,.2,.5,1])for(let x=-6;x<=6;x+=.3)for(let z=-3;z<=3;z+=.5){
 const a={x,y:L.diorama.field(x,z,'oz-book',12),z},b=P.project(a,c);assert.ok(Object.values(b).every(Number.isFinite));if(!c)assert.deepEqual(b,a);
 const next=P.project({...a,x:a.x+1e-5},c);assert.ok(Math.hypot(b.x-next.x,b.y-next.y,b.z-next.z)<.0001);
}
for(const x of [0,2,4]){const a=P.project({x,y:1e-7,z:0},1),b=P.project({x,y:-1e-7,z:0},1);assert.ok(Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)<1e-5);const foot=P.project({x,y:.5,z:0},1),head=P.project({x,y:1.5,z:0},1);if(x>0)assert.ok(head.x>foot.x,'Actor/tree/house height must align to curved surface normal');}
assert.equal(P.curvature(2.05),0);assert.equal(P.curvature(13.4),1);
for(const d of [0,8,38,1000]){const a=L.diorama.expedition(d,'oz-book',d),b=L.diorama.expedition(d+.001,'oz-book',d);assert.ok(Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)<.003);assert.equal(a.y,L.diorama.field(a.x,a.z,'oz-book',d));}
assert.notEqual(L.diorama.streamKey(0,'oz'),L.diorama.streamKey(40,'oz'));
assert.notEqual(L.diorama.field(1,1,'oz',0),L.diorama.field(1,1,'oz',40));
function glb(name){const b=fs.readFileSync('outputs/assets/hero/'+name+'.glb');assert.equal(b.toString('ascii',0,4),'glTF');assert.equal(b.readUInt32LE(4),2);return JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));}
const house=glb('hearthframe'),sword=glb('wayfarer-sword');assert.ok(house.nodes.some(n=>n.name==='Entrance'));assert.ok(house.nodes.some(n=>n.name==='Sleeping'));assert.ok(house.nodes.some(n=>n.name.startsWith('Roof_')));assert.ok(house.nodes.some(n=>n.name.startsWith('Bed_')));assert.ok(house.nodes.some(n=>n.name.startsWith('Glasshouse_')));assert.ok(sword.nodes.some(n=>n.name==='Grip'));assert.ok(sword.nodes.some(n=>n.name==='Tip'));
const spec=JSON.parse(fs.readFileSync('outputs/assets/hero/geometry-contract.json'));assert.ok(spec.door.width>.6&&spec.door.height>spec.traveler.height);assert.ok(spec.room.width>spec.bed.width&&spec.room.depth>spec.bed.depth);assert.ok(spec.fireDistance>spec.room.width/2+.3);assert.equal(spec.sword.grip[0],0);
const ctx={};vm.createContext(ctx);vm.runInContext(fs.readFileSync('outputs/actor-poses.js','utf8'),ctx);vm.runInContext(fs.readFileSync('outputs/actor-art.js','utf8'),ctx);const slots=[];for(let t=0;t<.5;t+=.05)slots.push(ctx.AcreActor.socket({visual:'long-blade'},'attack',t));assert.ok(new Set(slots.map(p=>p.x+':'+p.angle)).size>=3);
assert.equal(JSON.parse(fs.readFileSync('outputs/item-catalog.json')).items.length,88);
console.log('PASS projection continuity/identity, nonrepeating journey coordinates, GLB sockets, hero dimensions, attack sockets, 88-item catalog');
