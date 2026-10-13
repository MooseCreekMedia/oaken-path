/* Original live sprite capture + bounded ink/pixel finish. No game/save ownership. */
export function createHauntedPresentation(T,{renderer,scene,camera,traveler,keep}){
 const spriteTarget=keep(new T.WebGLRenderTarget(96,128,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,format:T.RGBAFormat}));
 const worldTarget=keep(new T.WebGLRenderTarget(308,160,{minFilter:T.NearestFilter,magFilter:T.NearestFilter}));
 const spriteCamera=new T.OrthographicCamera(-1,1,1,-1,.01,100);spriteCamera.layers.set(1);
 const spriteMat=keep(new T.MeshBasicMaterial({map:spriteTarget.texture,transparent:true,alphaTest:.08,side:T.DoubleSide}));spriteMat.userData.acreRigid=true;
 const sprite=new T.Mesh(keep(new T.PlaneGeometry(1,1)),spriteMat);sprite.name='LiveInkTraveler';scene.add(sprite);
 const finishScene=new T.Scene(),finishCamera=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const finish=keep(new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,uniforms:{opaque:{value:1},image:{value:worldTarget.texture},texel:{value:new T.Vector2(1/308,1/160)}},vertexShader:'varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
 precision highp float;uniform float opaque;uniform sampler2D image;uniform vec2 texel;varying vec2 uv0;
 float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
 void main(){vec4 a=texture2D(image,uv0);vec3 c=a.rgb*1.12;float l=lum(c),edge=0.;vec3 glow=vec3(0.);
 for(int i=0;i<4;i++){vec2 v=i==0?vec2(1.,0.):i==1?vec2(-1.,0.):i==2?vec2(0.,1.):vec2(0.,-1.);vec3 n=texture2D(image,uv0+v*texel).rgb;edge=max(edge,lum(n)-l);glow+=max(vec3(0.),n-vec3(.68));}
 c=mix(c,c*vec3(.52,.49,.65),smoothstep(.11,.28,edge)*.16);
 for(int j=0;j<4;j++){vec2 v=j==0?vec2(2.,2.):j==1?vec2(-2.,2.):j==2?vec2(2.,-2.):vec2(-2.,-2.);glow+=max(vec3(0.),texture2D(image,uv0+v*texel).rgb-vec3(.72))*.35;}c+=glow*.12;c=mix(c,vec3(l)*vec3(.86,.89,1.08),.025);
 c=pow(max(c,vec3(0.)),vec3(1./2.2));float d=mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y)*2.,4.)/4.;c=floor(c*96.+.3+d*.4)/96.;
 c=pow(max(c,vec3(0.)),vec3(2.2));gl_FragColor=vec4(c,mix(a.a,1.,opaque));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));const screen=new T.Mesh(keep(new T.PlaneGeometry(2,2)),finish);screen.onBeforeRender=()=>{};finishScene.add(screen);
 let stats={calls:0,triangles:0},angle=0;
 function render({width,height,scale,displayScale=1,pose,charm,direct=false}){
  const w=Math.max(1,Math.round(width)),h=Math.max(1,Math.round(height));if(worldTarget.width!==w||worldTarget.height!==h){worldTarget.setSize(w,h);finish.uniforms.texel.value.set(1/w,1/h);}
  if(direct){traveler.root.traverse(o=>o.layers.set(0));charm?.traverse(o=>o.layers.set(0));sprite.visible=false;renderer.setRenderTarget(worldTarget);renderer.render(scene,camera);const b={...renderer.info.render};finish.uniforms.opaque.value=scene.background?1:0;renderer.setRenderTarget(null);renderer.render(finishScene,finishCamera);stats={calls:b.calls+1,triangles:b.triangles+2};angle=Math.atan2(camera.position.x,camera.position.z);return;}
  scene.updateMatrixWorld(true);const center=traveler.root.localToWorld(new T.Vector3(0,.64,0)),direction=camera.position.clone().sub(center).normalize();angle=Math.round(Math.atan2(direction.x,direction.z)/(Math.PI/4))*Math.PI/4;
  // Eight deliberately limited viewing angles, flat nearest-filtered cutout, same actual animated rig.
  spriteCamera.left=-.82*scale*displayScale;spriteCamera.right=.82*scale*displayScale;spriteCamera.top=.99*scale*displayScale;spriteCamera.bottom=-.99*scale*displayScale;
  spriteCamera.position.copy(center).add(new T.Vector3(Math.sin(angle)*8,2.4,Math.cos(angle)*8));spriteCamera.lookAt(center);spriteCamera.updateProjectionMatrix();
  traveler.root.traverse(o=>o.layers.set(1));charm?.traverse(o=>o.layers.set(1));scene.traverse(o=>{if(o.isLight)o.layers.enable(1);});
  const bg=scene.background,fog=scene.fog,oldColor=renderer.getClearColor(new T.Color()),alpha=renderer.getClearAlpha();scene.background=null;scene.fog=null;sprite.visible=false;
  renderer.setRenderTarget(spriteTarget);renderer.setClearColor(0,0);renderer.clear();renderer.render(scene,spriteCamera);const a={...renderer.info.render};scene.background=bg;scene.fog=fog;
  sprite.visible=true;sprite.position.copy(scene.worldToLocal(center.clone()));sprite.quaternion.copy(camera.quaternion);sprite.scale.set(1.64*scale,1.98*scale,1);
  charm?.traverse(o=>o.layers.set(0));const charmVisible=charm?.visible;if(charm)charm.visible=false;renderer.setRenderTarget(worldTarget);renderer.setClearColor(oldColor,alpha);renderer.render(scene,camera);const b={...renderer.info.render};
  if(charm)charm.visible=charmVisible;finish.uniforms.opaque.value=bg?1:0;renderer.setRenderTarget(null);renderer.render(finishScene,finishCamera);stats={calls:a.calls+b.calls+1,triangles:a.triangles+b.triangles+2};
 }
 return{render,metrics:()=>({technique:sprite.visible?'glance-eight-angle-impostor':'direct-skinned-pixel-world',sprite:[96,128],worldPixels:[worldTarget.width,worldTarget.height],angle,...stats}),dispose(){scene.remove(sprite);}};
}
