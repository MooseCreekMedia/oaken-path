import QtQuick
import QtQuick.Window
Window {
 id: root; width:1280;height:720;visible:true;color:"transparent";title:"Open Path Monkey"
 flags: Qt.FramelessWindowHint | Qt.WindowStaysOnTopHint | Qt.WindowTransparentForInput | Qt.WindowDoesNotAcceptFocus | Qt.Tool
 property string petKind:'monkey';property string petHat:'none';property string scarf:'#84b6a3';property real recallStamp:0;
 property real jumpStarted:-100
 property real cleanStamp:0
 property real previewStamp:0
 property real previewUntil:0
 property real peekUntil:0
 property bool foundPerch:false
 property var piles:[]
 function litter(kind){
  let lx=Math.max(18,Math.min(1230,root.tx+45)),ly=Math.max(20,Math.min(680,root.ty+30));
  let found=root.piles.find(p=>p.kind===kind&&Math.abs(p.x-lx)<55&&Math.abs(p.y-ly)<40);
  if(found){found.amount=Math.min(40,found.amount+1);return;}
  if(root.piles.length>=4)return;
  let obj=pileFactory.createObject(root,{x:lx,y:ly,kind:kind});root.piles=root.piles.concat([obj]);
 }
 function settle(){
  let a=root.edges.filter(r=>r.y>60&&r.y<680&&r.width>100);
  let r=a.length?a[Math.floor(Math.random()*a.length)]:{x:20,y:690,width:1200};
  root.tx=Math.max(50,Math.min(1190,r.x+40+Math.random()*(r.width-100)));root.ty=r.y-25;
  root.action=Math.random()<.4?4:Math.random()<.65?5:6;
  if(Math.abs(root.tx-root.px)>120&&Math.random()<.3){root.action=10;root.jumpStarted=root.phase;}
  if(Math.random()<.18){root.action=7;root.peekUntil=root.phase+18;root.ty=r.y+12;}
  if(root.action===4){let movie=root.edges.find(e=>e.width>650&&e.y<100);if(movie){root.tx=movie.x+movie.width*.7;root.ty=movie.y+movie.height-25;}}
  root.speech=root.action===7?'Peek!':root.action===4?'Movie time.':root.action===5?'Pancake time.':'Making my bed.';root.speechUntil=root.phase+9;
  activity.interval=300000+Math.floor(Math.random()*300000);
 }
 Component {
  id:pileFactory
  Window {
   id:pile;property string kind:'popcorn';property int amount:1
   width:54;height:38;visible:true;color:'transparent';title:'Monkey Mess'
   flags:Qt.FramelessWindowHint|Qt.WindowStaysOnTopHint|Qt.WindowDoesNotAcceptFocus|Qt.Tool
   onAmountChanged:crumbs.requestPaint()
   Canvas {id:crumbs;anchors.fill:parent;onPaint:{let g=getContext('2d');g.clearRect(0,0,width,height);
    function r(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
    if(pile.kind==='banana'){r(12,22,25,5,'#e5c65f');r(9,15,6,11,'#f5dc7e');r(32,13,5,13,'#f5dc7e');r(21,10,5,16,'#e5c65f');r(22,7,3,5,'#8c6d3c');}
    else if(pile.kind==='pancakes'){let n=Math.min(8,pile.amount);r(4,31,44,4,'#c3d2c4');for(let j=0;j<n;j++){r(10,28-j*3,32,4,'#c79152');r(13,27-j*3,26,2,'#e5bd79');}r(23,24-(n-1)*3,7,3,'#f3dd8c');r(2,24,5,3,'#c79152');r(45,29,4,3,'#c79152');}
    else {for(let j=0;j<Math.min(40,pile.amount*3);j++){let row=Math.floor(Math.sqrt(j)),col=j-row*row;let xx=25-row*3+col*3,yy=30-(6-row)*3;r(xx,yy,5,4,j%3?'#f2e3ae':'#d7b969');r(xx+1,yy-2,3,3,'#fff2c7');}}
   }}
   MouseArea {anchors.fill:parent;cursorShape:Qt.PointingHandCursor;onClicked:{root.piles=root.piles.filter(p=>p!==pile);root.speech='Thanks for tidying!';root.speechUntil=root.phase+7;pile.destroy();}}
  }
 }
 property string speech:"";property real speechUntil:0;property real shyUntil:0; property real px: 220;property real py: 180;property real tx:220;property real ty:180;property real phase:0;property int action:0;property var edges:[]
 Timer {interval:2000;running:true;repeat:true;triggeredOnStart:true;onTriggered:{let req=new XMLHttpRequest();req.open('GET','http://127.0.0.1:6090/monkey-surfaces.json');req.onreadystatechange=function(){if(req.readyState===4&&req.status===200){try{root.edges=JSON.parse(req.responseText);if(!root.foundPerch&&root.edges.length){root.foundPerch=true;root.settle();}}catch(e){}}};req.send();}}
 Timer {interval:2000;running:true;repeat:true;triggeredOnStart:true;onTriggered:{let q=new XMLHttpRequest();q.open('GET','http://127.0.0.1:6090/companion.json');q.onreadystatechange=function(){if(q.readyState===4&&q.status===200){try{let p=JSON.parse(q.responseText);root.petKind=p.kind;root.petHat=p.hat;root.scarf=p.color;if(p.clean&&p.clean!==root.cleanStamp){root.cleanStamp=p.clean;for(let pile of root.piles)pile.destroy();root.piles=[];}if(p.preview&&p.preview.stamp!==root.previewStamp&&Date.now()<p.preview.expires){root.previewStamp=p.preview.stamp;root.previewUntil=root.phase+20;root.action=({walk:0,peek:7,eat:4,sleep:6,cook:5,hang:8,climb:9,jump:10})[p.preview.action];if(root.action===7)root.peekUntil=root.phase+18;if(root.action===10){root.jumpStarted=root.phase;root.tx=Math.max(50,Math.min(1190,root.px+120));}if(root.action===9){root.ty=Math.max(60,root.py-100);}if(root.action===0){root.tx=Math.max(50,Math.min(1190,root.px+180));}root.speech='Animation preview';root.speechUntil=root.phase+3;}if(p.recall&&p.recall!==root.recallStamp){root.recallStamp=p.recall;root.px=900;root.py=420;root.tx=900;root.ty=420;root.peekUntil=0;root.action=4;root.speech='Here I am!';root.speechUntil=root.phase+10;}}catch(e){}}};q.send();}}
 Timer {id:activity;interval:420000;running:true;repeat:true;triggeredOnStart:true;onTriggered:root.settle()}
 Timer {interval:20000;running:true;repeat:true;onTriggered:{if(Math.abs(root.tx-root.px)>8)return;if(root.action===4)root.litter('popcorn');if(root.action===5){root.litter('pancakes');if(Math.random()<.3)root.litter('banana');}if(root.action===6&&Math.random()<.2)root.litter('banana');}}

 Timer {interval:50;running:true;repeat:true;onTriggered:{root.phase+=.05;if(root.action===10&&root.phase-root.jumpStarted>2){root.action=4;}if(root.previewUntil&&root.phase>=root.previewUntil){root.previewUntil=0;root.action=4;root.peekUntil=0;}if(root.action===7&&root.phase>=root.peekUntil){root.action=4;root.ty=Math.max(40,root.ty-37);}root.px+=(root.tx-root.px)*.045;root.py+=(root.ty-root.py)*.045;art.requestPaint();}}
 Timer {interval:400;running:false;repeat:true;onTriggered:{let q=new XMLHttpRequest();q.open('GET','http://127.0.0.1:6090/monkey-pointer.json');q.onreadystatechange=function(){if(q.readyState===4&&q.status===200){try{let p=JSON.parse(q.responseText);if(Math.hypot(p.x-root.px,p.y-root.py)<60&&root.phase>root.shyUntil){root.shyUntil=root.phase+35;root.tx=Math.max(35,Math.min(1190,root.px+(p.x>root.px?-70:70)));root.speech='beware my monkey';root.speechUntil=root.phase+8;}}catch(e){}}};q.send();}}
 Canvas {id:art;anchors.fill:parent;onPaint:{let g=getContext('2d');g.clearRect(0,0,width,height);let moving=Math.abs(root.tx-root.px)>5;let x=Math.round(root.px),y=Math.round(root.py+(root.action===10?-Math.sin(Math.min(1,(root.phase-root.jumpStarted)/2)*Math.PI)*55:moving?Math.sin(root.phase*3)*5:0));function r(a,b,w,h,c){g.fillStyle=c;g.fillRect(x+a,y+b,w,h)}
 if(root.action===8||root.action===9){g.strokeStyle='#9eae85';g.lineWidth=2;g.beginPath();g.moveTo(x,y-45);g.lineTo(x,y+22);g.stroke();}
 if(!moving&&root.action===5){r(21,20,31,6,'#687e70');r(25,10,23,8,'#3b4d47');r(29,5,15,5,'#d3a267');r(37,-3+Math.sin(root.phase)*2,2,5,'#cbd4bb');r(10,2,20,3,'#775b40');}
 if(!moving&&root.action===6){r(-25,20,60,8,'#735743');r(-23,14,55,8,'#77968b');r(-22,11,16,7,'#e0d7b4');}
 if(!moving&&root.action===4){g.strokeStyle='#9cb6a0';g.lineWidth=3;g.beginPath();g.moveTo(x-40,y-5);g.quadraticCurveTo(x,y+55,x+40,y-5);g.stroke();r(22,0,15,18,'#cb7560');r(23,-5,13,8,'#f4e2a5');}
 if(root.phase<root.speechUntil){let text=root.speech;g.font='12px sans-serif';let bw=g.measureText(text).width+16;let bx=Math.max(4,Math.min(width-bw-4,x-bw/2));g.fillStyle='#f2e8ca';g.fillRect(bx,Math.max(2,y-53),bw,23);g.fillStyle='#344536';g.fillText(text,bx+8,Math.max(2,y-53)+16);}
 if(root.action===7&&!moving){g.save();g.beginPath();g.rect(x-35,y-45,70,34);g.clip();}
 // Original pixel monkey: curled tail, ears, face, little satchel.
 g.strokeStyle='#8f6241';g.lineWidth=5;g.beginPath();g.arc(x-18,y+6,10,.5,5.7);g.stroke();r(-10,-4,20,23,'#8f6241');r(-15,-20,30,23,root.petKind==='fox'?'#c67e49':'#9d704b');if(root.petKind==='fox'){r(-15,-28,7,14,'#c67e49');r(8,-28,7,14,'#c67e49');}r(-20,-15,7,10,'#bd9363');r(13,-15,7,10,'#bd9363');r(-11,-13,22,14,'#e1ba83');r(-7,-11,3,4,'#283d32');r(5,-11,3,4,'#283d32');r(-3,-3,6,2,'#6a4935');r(-12,16,9,5,'#60452f');r(4,16,9,5,'#60452f');r(6,2,8,10,'#718462');r(-11,0,23,4,root.scarf);if(root.petHat==='cap'){r(-16,-24,32,5,'#729a87');r(-11,-31,22,8,'#729a87');}if(root.petHat==='leaf'){r(-8,-26,17,8,'#83b671');r(-3,-30,8,7,'#b3cc82');}if(root.petHat==='crown'){r(-15,-24,30,5,'#edce76');for(let j=0;j<3;j++)r(-14+j*12,-31,5,8,'#edce76');}

 if(root.action===7&&!moving)g.restore();
 // Alternating hands, footfall and single popcorn pieces give each long activity motion.
 let beat=Math.floor(root.phase*4)%4;
 if(root.action===8||root.action===9){r(-21,-31+(beat%2)*3,7,23,'#9d704b');r(15,-31-((beat+1)%2)*3,7,23,'#9d704b');r(-23,-35,9,5,'#e1ba83');r(14,-35,9,5,'#e1ba83');}
 if(!moving&&root.action===6){r(-7,-11,3,4,'#e1ba83');r(5,-11,3,4,'#e1ba83');r(-7,-9,3,1,'#283d32');r(5,-9,3,1,'#283d32');g.fillStyle='#dce4c8';g.font='12px monospace';g.fillText('z',x+20,y-24-Math.floor(root.phase%4));}
 if(moving){r(-15,-1+beat%2*3,5,13,'#9d704b');r(10,-1-(beat%2)*3,5,13,'#9d704b');r(-10,18-(beat%2)*4,9,4,'#60452f');}
 else if(root.action===4){let lift=beat<2?0:-12;r(14,3+lift,10,4,'#bd9363');if(beat===2)r(13,-10,4,3,'#fff2c7');}
 if(!moving&&root.action===5){r(12,1+beat,16,4,'#bd9363');r(28,-2+beat,12,2,'#d4b987');if(beat===2)r(35,-12,10,3,'#e5bd79');}
 if(Math.floor(root.phase*2)%23===0){r(-7,-11,3,4,'#e1ba83');r(5,-11,3,4,'#e1ba83');r(-7,-9,3,1,'#283d32');r(5,-9,3,1,'#283d32');}
 if(!moving&&root.action===1){r(18,6,12,7,'#dfad65');r(16,8,5,4,'#8f6241');}if(!moving&&root.action===2){g.strokeStyle='#d1c5a0';g.lineWidth=3;g.beginPath();g.arc(x+22,y-10,7,0,7);g.stroke();r(16,-4,4,12,'#76543c');}if(!moving&&root.action===3){r(22,17,14,4,'#70563d');r(25,7,8,10,'#d48b48');r(28,3,3,10,'#efd486');}
 }}
}
