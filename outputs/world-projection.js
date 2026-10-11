/* One view-only deformation shared by every rendered vertex and CPU anchor.
 * Coordinates, IDs, route progress and rewards remain in source-world space. */
(function(root){'use strict';
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 function curvature(span){return clamp((span-3)/10.4,0,1);}
 function project(p,c){
  const x=p.x*.72,z=p.z*1.16,r=Math.hypot(x,z),a=Math.min(1.55,r/3.25),R=5.1;
  let f=r>1e-6?(R+Math.max(0,p.y))*Math.sin(a)/r:(R+Math.max(0,p.y))/3.25;
  const d=clamp(-p.y/5,0,1),reference=p.y> -1.4?1+p.y*.12/1.4:p.y> -3.1?.88+(p.y+1.4)*.22/1.7:p.y> -4.3?.66+(p.y+3.1)*.38/1.2:.28+(p.y+4.3)*.28/.7;
  if(p.y<0){const t=clamp(d/.18,0,1),blend=t*t*(3-2*t),under=reference>.0001?Math.sqrt(1-d*d)/reference:0;f+=(under-f)*blend;}
  const y=p.y>=0?(R+p.y)*Math.cos(a)-R:R*(Math.cos(a)-1)*(1-d)-2*R*d;
  return{x:p.x+(x*f-p.x)*c,y:p.y+(y-p.y)*c,z:p.z+(z*f-p.z)*c};
 }
 // Rigid local tangent frame: orthonormal, never stretches a roof or hand.
 function frame(p,c){const a=project(p,c),dx=project({...p,x:p.x+.01},c),dz=project({...p,z:p.z+.01},c),norm=v=>{const d=Math.hypot(...v)||1;return v.map(n=>n/d);},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],x=norm([dx.x-a.x,dx.y-a.y,dx.z-a.z]),z0=norm([dz.x-a.x,dz.y-a.y,dz.z-a.z]),y=norm(cross(z0,x)),z=norm(cross(x,y));return {anchor:a,x,y,z};}
 const glsl=`uniform float acreCurve;
 vec3 acreProject(vec3 p){vec2 q=p.xz*vec2(.72,1.16);float r=length(q);float a=min(1.55,r/3.25);float R=5.1;float f=r>.000001?(R+max(0.,p.y))*sin(a)/r:(R+max(0.,p.y))/3.25;float d=clamp(-p.y/5.,0.,1.);float ref=p.y> -1.4?1.+p.y*.12/1.4:p.y> -3.1?.88+(p.y+1.4)*.22/1.7:p.y> -4.3?.66+(p.y+3.1)*.38/1.2:.28+(p.y+4.3)*.28/.7;if(p.y<0.)f=mix(f,ref>.0001?sqrt(1.-d*d)/ref:0.,smoothstep(0.,.18,d));float y=p.y>=0.?(R+p.y)*cos(a)-R:R*(cos(a)-1.)*(1.-d)-2.*R*d;return mix(p,vec3(q.x*f,y,q.y*f),acreCurve);}
 `;
 function install(material,uniform){
  if(material.userData.acreProjection)return;material.userData.acreProjection=true;
  const previousCompile=material.onBeforeCompile,previousKey=material.customProgramCacheKey.bind(material);material.onBeforeCompile=shader=>{previousCompile.call(material,shader);shader.uniforms.acreCurve=uniform;shader.vertexShader=glsl+shader.vertexShader;
   shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`vec4 acreSource=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 acreSource=instanceMatrix*acreSource;
 #endif
 acreSource=modelMatrix*acreSource;
 vec4 mvPosition=viewMatrix*vec4(acreProject(acreSource.xyz),1.);gl_Position=projectionMatrix*mvPosition;`);
   // Transform normals by the same nonlinear surface derivative (including instances).
   shader.vertexShader=shader.vertexShader.replace('#include <defaultnormal_vertex>',`#include <defaultnormal_vertex>
 vec4 acreBase=vec4(position,1.);vec3 acreN=objectNormal;
 #ifdef USE_INSTANCING
 acreBase=instanceMatrix*acreBase;acreN=mat3(instanceMatrix)*acreN;
 #endif
 vec3 acreP=(modelMatrix*acreBase).xyz;acreN=normalize(mat3(modelMatrix)*acreN);
 vec3 acreT=normalize(cross(acreN,abs(acreN.y)>.9?vec3(1.,0.,0.):vec3(0.,1.,0.)));vec3 acreB=cross(acreN,acreT);
 vec3 acre0=acreProject(acreP);vec3 acreNT=acreProject(acreP+acreT*.005)-acre0;vec3 acreNB=acreProject(acreP+acreB*.005)-acre0;
 transformedNormal=normalize(mat3(viewMatrix)*cross(acreNT,acreNB));`);
  };material.customProgramCacheKey=()=> 'acre-shared-projection-v2:'+previousKey();
 }
 root.AcreWorldProjection={project,curvature,frame,install};if(typeof module!=='undefined')module.exports=root.AcreWorldProjection;
})(globalThis);
