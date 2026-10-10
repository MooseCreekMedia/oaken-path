/* Authored pixel-pose painter; atlas export and runtime color variants share this source. */
(function(root){
 const cache=new Map();const src=root.AcrePoseSource;let atlas=null,atlasFrames=null;
 if(typeof Image!=="undefined"){const image=new Image();Promise.all([new Promise(resolve=>{image.onload=()=>resolve(image);image.onerror=()=>resolve(null);image.src="/assets/traveler-body.png";}),fetch("/assets/traveler-body.json").then(r=>r.json()).catch(()=>null)]).then(([im,data])=>{if(im&&data){atlas=im;atlasFrames=data.frames;cache.clear();}});}

 const shade=(hex,n)=>{const v=parseInt((/^#[0-9a-f]{6}$/i.test(hex)?hex:'#648a86').slice(1),16);return '#'+[16,8,0].map(k=>Math.max(0,Math.min(255,((v>>k)&255)+n)).toString(16).padStart(2,'0')).join('')};
 function poly(g,pts,c){g.fillStyle=c;g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.closePath();g.fill()}
 function line(g,a,b,w,c){const n=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]),1);g.fillStyle=c;for(let i=0;i<=n;i++)g.fillRect(Math.round(a[0]+(b[0]-a[0])*i/n-w/2),Math.round(a[1]+(b[1]-a[1])*i/n-w/2),w,w)}
 function paint(g,p,color='#648a86'){
  const [hip,sx,sy,hx,hy,lx,ly,lfx,lfy,rx,ry,rfx,rfy,fx,fy,nx,ny,face]=p;
  if(hy>-15){poly(g,[[-18,-11],[14,-8],[19,-1],[-17,1]],'#24414c');poly(g,[[-17,-10],[13,-7],[16,-2],[-17,0]],color);g.fillStyle=shade(color,24);g.fillRect(-15,-9,25,2);return;}
  for(const [knee,foot,start] of [[[lx,ly],[lfx,lfy],[-4,hip]],[[rx,ry],[rfx,rfy],[4,hip]]]){
   line(g,start,knee,6,'#172532');line(g,knee,foot,5,'#172532');line(g,start,knee,4,'#495d71');line(g,knee,foot,3,'#657b8a');g.fillStyle='#342d30';g.fillRect(foot[0]-3,foot[1]-2,8,3);g.fillStyle='#b99466';g.fillRect(foot[0]-2,foot[1]-2,6,1);
  }
  line(g,[sx-5,sy+4],[fx,fy],6,'#142431');line(g,[sx-5,sy+4],[fx,fy],4,shade(color,-25));
  poly(g,[[sx-8,sy],[sx+6,sy-1],[8,hip],[0,hip+3],[-8,hip]],'#142431');poly(g,[[sx-6,sy+1],[sx+5,sy+1],[6,hip],[-6,hip]],color);
  poly(g,[[sx-6,sy+2],[sx-3,sy+2],[-4,hip],[-6,hip]],shade(color,30));poly(g,[[sx+3,sy+3],[sx+5,sy+2],[6,hip],[3,hip]],shade(color,-22));
  g.fillStyle='#bf9c69';g.fillRect(-7,hip-2,14,2);g.fillStyle='#e6cc91';g.fillRect(0,hip-2,3,2);
 }
 function frame(action,t){if(action==='fish'&&root.AcreLifeDay)return root.AcreLifeDay.fishing(t).frame;if(action==='attack')return t<0?(t<-.1?0:1):t<.09?2:t<.25?3:4;const rows=src.poses[action]||src.poses.rest,ts=src.timings[action];if(ts){let ms=(t*1000)%ts.reduce((a,b)=>a+b,0);for(let i=0;i<ts.length;i++){ms-=ts[i];if(ms<0)return i%rows.length;}}return Math.floor(t*(action==='walk'?8:6))%rows.length;}
 function angleFor(item,action,i){const staff=/staff|wand|crook|trident/.test(item.visual||''),ranged=/bow|gun|pistol|rifle|blaster/.test(item.visual||'');return action==='attack'?(staff?[-.2,-.45,.1,.2,0][i%5]:ranged?0:[-.25,-1.1,1.1,.7,0][i%5]):action==='block'?-.75:action==='maintain'?1.4:action==='fish'?-.45:0;}
 function emitter(at,action,t,item={}){item=item||{};const rows=src.poses[action]||src.poses.rest,i=['sit','rise'].includes(action)?Math.min(2,Math.floor(t/.22)):frame(action,t),p=rows[i],len=item.visual==='short-blade'?12:26;const stowed=['cook','fire','roast','tend','weave','unpack','packing','pet','fish','sleep'].includes(action);if(stowed)return[at[0]+(action==='sleep'?-21:-23),at[1]-len*.65];const a=angleFor(item,action,i);return[at[0]+p[15]+Math.sin(a)*len,at[1]+p[16]+3-Math.cos(a)*len];}
 function body(action,index,color){const key=action+':'+index+':'+color;if(cache.has(key))return cache.get(key);const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.translate(...src.origin);const frame=atlasFrames?.find(f=>f.tag===action&&f.index===index);if(atlas&&frame&&color==='#648a86'){g.setTransform(1,0,0,1,0,0);g.drawImage(atlas,frame.x,frame.y,64,64,0,0,64,64);}else paint(g,(src.poses[action]||src.poses.rest)[index],color);if(cache.size>=96)cache.delete(cache.keys().next().value);cache.set(key,c);return c;}
 function draw(g,x,y,appearance={},item={},action='rest',t=0,gear={},options={}){
  item=item||{};
  const rows=src.poses[action]||src.poses.rest,i=['sit','rise'].includes(action)?Math.min(2,Math.floor(t/.22)):frame(action,t),p=rows[i],color=gear.outfit?.color||'#648a86',sleep=action==='sleep';
  g.save();g.translate(Math.round(x),Math.round(y));g.imageSmoothingEnabled=false;if(options.groundShadow!==false){g.fillStyle='#263b3b';g.fillRect(-10,1,31,2);}
  const face=p[17],packBack=options.packMode ? options.packMode==='worn' : action.startsWith('walk')||(!face&&!sleep);
  if(!packBack&&!options.hideStowed&&!options.packMode){g.save();g.translate(-27,-3);g.scale(.65,.65);root.AcreRenderer.pack(g,0,-17,gear);g.restore();}
  g.drawImage(body(action,i,color),-src.origin[0],-src.origin[1]);
  if(packBack)root.AcreRenderer.pack(g,p[1]-3,p[2]+5,gear);
  if(sleep){g.save();g.translate(p[3]+5,p[4]);g.rotate(-Math.PI/2);root.AcreRenderer.head(g,0,0,appearance,gear);g.restore();}else if(face===-1){g.save();g.translate(p[3],p[4]);g.scale(-1,1);root.AcreRenderer.head(g,0,0,appearance,gear);g.restore();}else root.AcreRenderer.head(g,p[3],p[4],appearance,gear);
  if(!sleep){g.fillStyle=shade(appearance.skin||'#d1af87',-20);g.fillRect(p[3]-5,p[4]+3,2,7);g.fillStyle=shade(appearance.skin||'#d1af87',25);g.fillRect(p[3]+2,p[4]+2,2,2);g.fillStyle=shade(color,35);g.fillRect(p[1]-5,p[2]+6,2,7);g.fillStyle='#d5bd88';g.fillRect(p[1]-3,p[2]+13,2,1);g.fillRect(p[1]+2,p[2]+13,2,1);}
  if(gear.trinket&&!sleep){g.save();g.translate(p[1]+4,p[2]+13);g.scale(.32,.32);root.AcreRenderer.weapon(g,0,0,gear.trinket);g.restore();}
  if(gear.outfit?.visual==='mail'){g.fillStyle='#c2c8b4';for(let k=0;k<5;k++)g.fillRect(p[1]-2+(k%2)*3,p[2]+4+k*2,2,1);}
  if(gear.outfit?.visual==='robe'||gear.outfit?.visual==='cloak')poly(g,[[-7,p[0]-7],[6,p[0]-7],[10,p[0]+3],[-10,p[0]+3]],shade(color,-15));
  if(sleep){if(item.visual&&!options.hideStowed){g.save();g.translate(-21,0);g.scale(.65,.65);root.AcreRenderer.weapon(g,0,0,item);g.restore();}g.fillStyle=options.quilt?'#a588a4':'#668e8a';g.fillRect(-16,-7-(Math.floor(t*.6)%2),33,7+(Math.floor(t*.6)%2));g.fillStyle='#d8c7a3';for(let k=0;k<4;k++)g.fillRect(-14+k*8,-6,3,2);g.restore();return;}
  line(g,[p[1]+5,p[2]+4],[p[15],p[16]],5,'#172532');line(g,[p[1]+5,p[2]+4],[p[15],p[16]],3,color);g.fillStyle=appearance.skin||'#d1af87';g.fillRect(p[15]-2,p[16]-1,4,4);
  const working=['cook','fire','roast','tend','weave','unpack','packing','pet'].includes(action);
  if(action==='fish'&&!options.hideStowed&&item.visual){g.save();g.translate(-23,0);g.scale(.65,.65);root.AcreRenderer.weapon(g,0,0,item);g.restore();}
  if(working){if(!options.hideStowed&&item.visual){g.save();g.translate(-23,0);g.scale(.65,.65);root.AcreRenderer.weapon(g,0,0,item);g.restore();}
   if(['cook','roast','fire','weave'].includes(action)){line(g,[p[15],p[16]],action==='cook'?[22+(i%2),-4]:[p[15]+15,p[16]+5],2,'#d5b688');if(action==='roast'){g.fillStyle='#f2ddba';g.fillRect(p[15]+14,p[16]+2,4,5);}}
   if(action==='tend'){g.fillStyle='#91bac1';g.fillRect(p[15]+1,p[16],6,4);line(g,[p[15]+5,p[16]],[p[15]+11,p[16]+4],2,'#c4ddc7');}
  }else{
   g.save();g.translate(p[15],p[16]+3);
   const angle=angleFor(item,action,i);
   g.rotate(angle);if(!options.hideWeapon&&(action==='fish'||item.visual||item.kind))root.AcreRenderer.weapon(g,0,0,action==='fish'?{visual:'fishing-rod',color:'#b59464'}:item,i);g.restore();
   if(action==='maintain'){g.fillStyle='#e0d8b5';g.fillRect(p[15]+2,p[16]-2,5,2);}
  }
  g.restore();return {frame:i,head:[p[3],p[4]],hand:[p[15],p[16]],facing:face};
 }
 function socket(item,action,t){const rows=src.poses[action]||src.poses.rest,i=['sit','rise'].includes(action)?Math.min(2,Math.floor(t/.22)):frame(action,t),p=rows[i];return {x:p[15],y:p[16]+3,angle:angleFor(item,action,i),frame:i};}
 root.AcreActor={draw,paint,frame,emitter,socket,atlasReady:()=>!!atlas,cacheSize:()=>cache.size};
 if(typeof module!=='undefined')module.exports=root.AcreActor;
})(globalThis);
