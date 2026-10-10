(function(root){
 const stations={entrance:[92,156],rest:[151,157],fire:[199,157],roast:[199,157],cook:[211,153],sleep:[60,153],maintain:[291,153],weave:[291,153],tend:[372,155],fish:[352,124],pet:[170,158]};
 root.AcreCampLayout={width:460,height:180,stations,point:a=>(stations[a]||stations.rest).slice(),route:(from,to)=>[from,[from[0],156],[to[0],156],to]};
})(globalThis);
