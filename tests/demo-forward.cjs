const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const c={console,globalThis:null};c.globalThis=c;vm.createContext(c);for(const f of ['inventory','camp-system','camp-layout','interactions','persistence'])vm.runInContext(fs.readFileSync(__dirname+'/../outputs/'+f+'.js','utf8'),c);
const s={kills:0,bag:[],overflow:[],next:1,hp:100,energy:90,food:1,wood:0,materials:{scrap:0},equipped:0,plots:[],campSite:{water:false,kind:'clearing'},campKit:{tools:[],skills:{fishing:0,cooking:0,gardening:0},fish:0,meals:0}};
let actions=new Set(),last=s.energy;for(let i=0;i<2400;i++){c.AcreCamp.step(s,.1,i*.1);actions.add(s.campTask.action);assert(s.campTask.elapsed<30);assert(!s.campKit.fish&&!s.campKit.meals);assert(!s.bag.length);}
assert(actions.has('read')&&actions.has('pet')&&actions.has('rest'));assert(s.energy>=last);assert(c.AcreInteractions.eligible(s,'read'));assert(!c.AcreInteractions.eligible(s,'fish'));assert.equal(c.AcreCamp.duration('read'),24);
console.log('PASS four-minute no-tool home life: approach/read/recover/leave; no phantom fish, loot or meals', [...actions]);
