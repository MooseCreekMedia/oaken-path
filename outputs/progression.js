(function(root){'use strict';
const PERKS=[{id:'bladecraft',name:'Bladecraft',icon:'⚔',text:'+2 damage per rank',cap:10},{id:'ward',name:'Trail ward',icon:'⬡',text:'4.5% incoming reduction per rank; combined cap 65%',cap:10},{id:'fortune',name:'Fortune',icon:'✧',text:'+4 percentage points gear chance; favor rarer loot',cap:10},{id:'learning',name:'Curiosity',icon:'◈',text:'+15% encounter XP per rank',cap:10},{id:'foraging',name:'Forager',icon:'♧',text:'+1 food from gatherings per rank',cap:10},{id:'recovery',name:'Hearthkeeper',icon:'♨',text:'+0.5 health per second at camp per rank',cap:10}];
const CAP=50,WEIGHTS=[60,25,10,4,1],CHANCES={battle:.65,gather:.2,shrine:.1,discovery:.85,pursuit:.65,sanctuary:.1,landmark:.85},BASE_XP={battle:15,gather:8,shrine:6,discovery:12,pursuit:15,sanctuary:6,landmark:20};
function need(level){return 40+level*20;}
function create(xp=0){let p={version:1,level:1,xp:0,totalXP:0,points:0,perks:{}};gain(p,Math.max(0,Math.floor(xp)));return p;}
function rank(p,id){return p.perks[id]||0;}
function gain(p,xp){xp=Math.max(0,Math.floor(xp));p.totalXP+=xp;if(p.level===CAP)return 0;p.xp+=xp;let levels=0;while(p.level<CAP&&p.xp>=need(p.level)){p.xp-=need(p.level);p.level++;p.points++;levels++;}if(p.level===CAP)p.xp=0;return levels;}
function assign(p,id){let d=PERKS.find(d=>d.id===id);if(!d||p.points<1||rank(p,id)>=d.cap)return false;p.perks[id]=rank(p,id)+1;p.points--;return true;}
function reset(p){p.perks={};p.points=p.level-1;}
function chance(p,kind){return Math.min(.98,(CHANCES[kind]||0)+rank(p,'fortune')*.04);}
function rarity(p,rng){const luck=rank(p,'fortune'),w=[60-luck*6,25+luck*3,10+luck*2,4+luck*.8,1+luck*.2];let x=rng()*100;for(let i=0;i<w.length;i++){x-=w[i];if(x<0)return i;}return 4;}
function reward(p,kind,stage,rng){const xp=Math.round((BASE_XP[kind]||0)*(1+stage*.1)*(1+rank(p,'learning')*.15));const levels=gain(p,xp);const dropped=rng()<chance(p,kind);return {xp,levels,dropped,rarity:dropped?rarity(p,rng):null};}
const api={PERKS,CAP,WEIGHTS,CHANCES,BASE_XP,need,create,rank,gain,assign,reset,chance,rarity,reward};root.AcreProgression=api;if(typeof module!=='undefined')module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
