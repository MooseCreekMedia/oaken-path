"""Original P1.3 modular island. Blender 5.2; metres, editable source + batched GLB.
Run --background --python this.py -- OUTDIR. No reference pixels embedded.
"""
import bpy, math, random, sys, os, json, hashlib
from mathutils import Vector
random.seed(13012)
out=sys.argv[sys.argv.index('--')+1];os.makedirs(out,exist_ok=True)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
M={}
def mat(n,c,metal=0,glow=0,alpha=1):
 m=bpy.data.materials.new(n);m.diffuse_color=(*c,alpha);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,alpha);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=.8;p.inputs['Emission Color'].default_value=(*c,1);p.inputs['Emission Strength'].default_value=glow;p.inputs['Alpha'].default_value=alpha
 if alpha<1:m.surface_render_method='DITHERED'
 M[n]=m;return m
for n,c in {'soil':(.20,.13,.08),'rock':(.22,.25,.28),'rockLight':(.32,.34,.30),'grass':(.19,.31,.10),'moss':(.28,.39,.12),'leaf':(.16,.28,.07),'leafGold':(.35,.43,.09),'bark':(.22,.12,.045),'oak':(.38,.19,.07),'copper':(.44,.25,.09),'iron':(.075,.09,.11),'path':(.45,.38,.23),'flower':(.95,.72,.18),'whiteflower':(.85,.87,.65),'purple':(.48,.27,.65)}.items():mat(n,c,.55 if n=='copper' else 0)
mat('amber', (1,.40,.065),0,4);mat('cyan',(.08,.7,.95),.2,3);mat('water',(.035,.25,.39),.45,.14,.82);mat('foam',(.35,.8,1),0,.8,.7);mat('glass',(.4,.64,.39),.1,.15,.24)
# Small original painted pixel materials, embedded in both source and GLB.
for name,kind in [('grass','soil'),('rock','stone'),('rockLight','stone'),('bark','wood'),('oak','wood'),('copper','metal')]:
 image=bpy.data.images.new('Original '+name+' paint',width=64,height=64,alpha=True);pixels=[];base=M[name].diffuse_color[:3]
 for yy in range(64):
  for xx in range(64):
   n=random.random();grain=math.sin(xx*.7+math.sin(yy*.13)*2) if kind=='wood' else math.sin(xx*.9+yy*.6)*.25
   f=.78+n*.32+grain*.12
   if kind=='stone' and (xx+int(math.sin(yy*.3)*4))%21==0:f*=.58
   if kind=='soil' and n>.93:f*=1.35
   pixels.extend([min(1,v*f) for v in base]+[1])
 image.pixels=pixels;image.pack();nodes=M[name].node_tree.nodes;tex=nodes.new('ShaderNodeTexImage');tex.image=image;tex.interpolation='Closest';M[name].node_tree.links.new(tex.outputs['Color'],nodes.get('Principled BSDF').inputs['Base Color'])
collections={}
def coll(n):
 if n not in collections:
  c=bpy.data.collections.new(n);bpy.context.scene.collection.children.link(c);collections[n]=c
 return collections[n]
category='terrain'
def own(o,n,m):
 o.name=n;o.data.materials.append(M[m]);
 for c in list(o.users_collection):c.objects.unlink(o)
 coll(category).objects.link(o);return o
# Author in Blender XYZ = runtime X,Z,Y.
def P(p):return (p[0],-p[2],p[1])
def box(n,p,s,m,bevel=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=P(p));o=own(bpy.context.object,n,m);o.scale=(s[0],s[2],s[1]);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if bevel:
  q=o.modifiers.new('crafted edges','BEVEL');q.width=bevel;q.segments=1;bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier=q.name)
 return o
def orb(n,p,s,m,sub=1):
 bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub,radius=1,location=P(p));o=own(bpy.context.object,n,m);o.scale=(s[0],s[2],s[1]);return o
def beam(n,a,b,r,m,verts=8):
 a,b=Vector(P(a)),Vector(P(b));d=b-a;bpy.ops.mesh.primitive_cylinder_add(vertices=verts,radius=r,depth=d.length,location=(a+b)/2);o=own(bpy.context.object,n,m);o.rotation_euler=d.to_track_quat('Z','Y').to_euler();return o
def cone(n,p,r1,r2,h,m,verts=9):
 bpy.ops.mesh.primitive_cone_add(vertices=verts,radius1=r1,radius2=r2,depth=h,location=P(p));return own(bpy.context.object,n,m)
def mesh(n,vs,fs,m):
 d=bpy.data.meshes.new(n);d.from_pydata([P(p) for p in vs],[],fs);d.update();uv=d.uv_layers.new(name='Original paint UV');
 for poly in d.polygons:
  for k in poly.loop_indices:
   v=vs[d.loops[k].vertex_index];uv.data[k].uv=(v[0]*.25,v[2]*.25)
 o=bpy.data.objects.new(n,d);coll(category).objects.link(o);o.data.materials.append(M[m]);return o
def torus(n,p,r,t,m,rotate=True):
 bpy.ops.mesh.primitive_torus_add(major_segments=20,minor_segments=5,location=P(p),major_radius=r,minor_radius=t);o=own(bpy.context.object,n,m)
 if rotate:o.rotation_euler.x=math.pi/2
 return o
# Quiet continuous height; same exact function exported for runtime grounding.
def height(x,z):return .48+.08*math.sin(x*.7)+.045*math.cos(z*1.3)
N=64;rings=[(1,0),(.98,-.5),(.89,-1.65),(.68,-3.1),(.38,-4.25),(.10,-5)]
vs=[]
for j,(r,y) in enumerate(rings):
 for i in range(N):
  a=i/N*math.tau;noise=1+.035*math.sin(a*5)+.025*math.cos(a*9);x=8.5*r*math.cos(a)*noise;z=5.5*r*math.sin(a)*noise;vs.append((x,height(x,z) if j==0 else y+random.uniform(-.22,.22),z))
for j in range(len(rings)-1):mesh('cliff-layer-'+str(j),vs[j*N:(j+2)*N],[(i,(i+1)%N,(i+1)%N+N,i+N) for i in range(N)],'soil' if j==0 else 'rock' if j%2 else 'rockLight')
# Top patch triangulation, pond opening rather than grass beneath water.
vs=[];fs=[];R=26
for j in range(R+1):
 for i in range(N):
  a=i/N*math.tau;r=j/R;noise=1+.035*math.sin(a*5)+.025*math.cos(a*9);x=8.5*r*math.cos(a)*noise;z=5.5*r*math.sin(a)*noise;vs.append((x,height(x,z),z))
for j in range(R):
 for i in range(N):
  ids=[j*N+i,j*N+(i+1)%N,(j+1)*N+(i+1)%N,(j+1)*N+i];cx=sum(vs[k][0] for k in ids)/4;cz=sum(vs[k][2] for k in ids)/4
  if ((cx-3.5)/2.0)**2+((cz-1.65)/1.45)**2>1:fs.append(ids)
mesh('meadow-surface',vs,fs,'grass')
# Rock cliffs, roots and hanging ivy with actual depth.
for i in range(100):
 a=random.random()*math.tau;r=random.uniform(.85,1);y=random.uniform(-3.1,-.15);x=8.5*r*math.cos(a)*(1+y*.06);z=5.5*r*math.sin(a)*(1+y*.06)
 orb('split-shale', (x,y,z),(random.uniform(.3,.7),random.uniform(.45,1.1),random.uniform(.25,.65)), 'rockLight' if i%3==0 else 'rock')
for i in range(35):
 a=random.random()*math.tau;x=8.3*math.cos(a);z=5.4*math.sin(a);prev=(x,.3,z)
 for k in range(random.randint(3,6)):
  p=(prev[0]*.91+random.uniform(-.15,.15),prev[1]-.48,prev[2]*.91);beam('hanging-root',prev,p,.035,'bark');orb('ivy',(p[0],p[1],p[2]),(.14,.23,.12),'leaf');prev=p
category='paths'
# Three coherent branches: porch/fire, pond and right tower.
for start,end in [((-1.2,.3),(-3.2,1.5)),((-3.2,1.5),(2.5,3.2)),((2.5,3.2),(5,-.6)),((-1.2,.3),(4,-.8))]:
 dx=end[0]-start[0];dz=end[1]-start[1];steps=int(math.hypot(dx,dz)*3)
 for i in range(steps+1):
  t=i/max(1,steps);x=start[0]+dx*t;z=start[1]+dz*t
  for side in [-1,1]:box('cobbled-path',(x+side*.17,height(x,z)+.025,z),(.31,.08,.28),'path',.035)
# Cottage, frontal gable faces +Z, glass roof on right slope.
category='home';hx,hz=-1.2,-1.8;base=.65;w=2.15;depth=3.6;ridge=4.5
box('stone-foundation',(hx,.48,hz),(4.6,.4,3.9),'rockLight',.08)
box('floorboards',(hx,.72,hz),(4.25,.12,3.7),'oak')
for back in [-1,1]:
 z=hz+back*depth/2
 if back<0:mesh('gable-wood',[(hx-w,base,z),(hx+w,base,z),(hx,base+ridge,z)],[(0,1,2)],'oak')
 else:
  mesh('front-gable',[(hx-w*(1-1.65/ridge),2.3,z),(hx+w*(1-1.65/ridge),2.3,z),(hx,base+ridge,z)],[(0,1,2)],'oak')
  for sign in [-1,1]:mesh('door-side-wall',[(hx+sign*.5,base,z),(hx+sign*w,base,z),(hx+sign*w*(1-1.65/ridge),2.3,z),(hx+sign*.5,2.3,z)],[(0,1,2,3)],'oak')
 for y in [1,1.4,1.8,2.2,2.6,3,3.4,3.8]:
  span=w*(1-(y-base)/ridge)
  beam('gable-board',(hx-span,y,z+back*.035),(hx+span,y,z+back*.035),.035,'bark')
 for sign in [-1,1]:beam('gable-frame',(hx+sign*w,base,z),(hx,base+ridge,z),.13,'copper')
# Left roof weathered shingle strips.
for j in range(16):
 t=(j+.5)/16;x=hx-w*(1-t);y=base+ridge*t
 for k in range(8):
  z=hz-depth/2+(k+.5)*depth/8;o=box('roof-shingle',(x-.06,y+.035,z),(.31,.055,.46),'bark' if (j+k)%3 else 'copper');o.rotation_euler.y=-math.atan2(ridge,w)
# Right glazed roof, individual panes, copper mullions, visibly planted inside.
for j in range(7):
 for k in range(8):
  t=(j+.5)/7;x=hx+w*(1-t);y=base+ridge*t;z=hz-depth/2+(k+.5)*depth/8
  o=box('greenhouse-pane',(x,y,z),(.64,.024,.42),'glass');o.rotation_euler.y=math.atan2(ridge,w)
for k in range(9):
 z=hz-depth/2+k*depth/8;beam('greenhouse-rib',(hx+w,base,z),(hx,base+ridge,z),.035,'copper')
for j in range(8):
 t=j/7;beam('glazing-crossbar',(hx+w*(1-t),base+ridge*t,hz-depth/2),(hx+w*(1-t),base+ridge*t,hz+depth/2),.03,'copper')
beam('ridge-copper',(hx,base+ridge,hz-2),(hx,base+ridge,hz+2),.14,'copper')
# Reachable front open doorway, side luminous panes, circular rose window.
z=hz+depth/2+.05
door=box('door',(hx-.78,1.5,z+.3),(.75,1.55,.12),'bark',.025);door.rotation_euler.z=-1.25
box('door-warm-glass',(hx-.78,1.9,z+.37),(.5,.55,.025),'amber')
for x in [hx-1.25,hx+1.25]:
 box('front-lit-window',(x,1.5,z),(.58,1.1,.05),'amber');beam('window-mullion',(x,1,z+.06),(x,2,z+.06),.035,'copper');beam('window-cross',(x-.3,1.5,z+.06),(x+.3,1.5,z+.06),.035,'copper')
torus('rose-window-rim',(hx,3.15,z),.4,.07,'copper');o=cone('rose-window',(hx,3.15,z),.36,.36,.04,'amber',24);o.rotation_euler.x=math.pi/2
beam('rose-cross',(hx,2.76,z+.08),(hx,3.55,z+.08),.035,'copper');beam('rose-cross',(hx-.38,3.15,z+.08),(hx+.38,3.15,z+.08),.035,'copper')
# True interior silhouettes, bed, stove, plants; no whole interior accessibility claim.
box('bed-frame',(hx,.9,hz-.55),(1.2,.25,1.7),'bark');box('bed-quilt',(hx,1.08,hz-.55),(1.1,.16,1.6),'purple');box('pillow',(hx,1.2,hz-1.1),(.75,.16,.4),'whiteflower')
for side in [0,1]:
 x=hx+1.3;z0=hz-1.1+side*1.6;box('plant-shelf',(x,1.3,z0),(1.0,.08,.55),'oak')
 for k in range(4):
  xx=x-.35+k*.24;cone('greenhouse-pot',(xx,1.48,z0),.12,.16,.25,'copper');orb('greenhouse-herbs',(xx,1.76,z0),(.18,.25,.18),'moss')
box('chimney',(hx+.9,4.2,hz-1.1),(.55,2,.55),'rockLight',.04)
for y in [3.5,3.75,4,4.25,4.5,4.75,5]:box('brick-course',(hx+.9,y,hz-1.1),(.6,.035,.6),'bark')
box('chimney-cap',(hx+.9,5.25,hz-1.1),(.7,.16,.7),'copper')
# Porch and real stair treads at front.
box('porch-deck',(hx,.7,.48),(4.65,.2,1.0),'oak')
for i in range(4):box('entrance-step',(hx,.58-i*.14,.98+i*.24),(1.35,.18,.27),'rockLight',.025)
for x in [hx-2,hx+2]:
 for z0 in [.2,.8]:beam('porch-post',(x,.65,z0),(x,1.5,z0),.07,'copper')
 beam('porch-rail',(x,1.4,.15),(x,1.4,.85),.06,'oak')
# Terrain furniture, flowers/grass are authored many elements, exported material-batched.
category='vegetation'
def tree(x,z,h,broad=False):
 y=height(x,z);beam('tree-trunk',(x,y,z),(x,y+h*.75,z),.15 if not broad else .30,'bark')
 if broad:
  for a in range(7):
   aa=a*math.tau/7;end=(x+math.cos(aa)*1.3,y+h*.75+random.uniform(-.3,.4),z+math.sin(aa)*1.3);beam('tree-branch',(x,y+h*.35,z),end,.13,'bark');orb('broadleaf-canopy',end,(1.25,.65,1.0),'leafGold' if a%3 else 'leaf',2)
 else:
  for j in range(4):cone('pine-tier',(x,y+h*(.30+j*.17),z),h*(.27-j*.045),0,h*.44,'leaf' if j%2 else 'moss',9)
for x,z,h in [(-6,-2.9,3.4),(-4.8,-4,4.3),(-2.8,-4.3,5.2),(.2,-4.6,3.7),(2.4,-4,4.6),(4.5,-3.7,3.9),(6,-2.5,3.1),(7,-1.3,2.7)]:tree(x,z,h)
tree(-5,.1,3.6,True)
for i in range(420):
 x=random.uniform(-8,8);z=random.uniform(-5,5)
 if (x/8.3)**2+(z/5.2)**2>1 or ((x-3.5)/2.3)**2+((z-1.65)/1.7)**2<1 or (abs(x-hx)<2.5 and -4<z<1):continue
 y=height(x,z)
 if i%3:
  for k in range(3):
   a=k*2.1;mesh('grass-blade',[(x+math.cos(a)*.08,y,z+math.sin(a)*.08),(x-.03,y+.16+random.random()*.17,z),(x-.06,y,z-.03)],[(0,1,2)],'moss')
 else:
  beam('flower-stem',(x,y,z),(x,y+.20,z),.01,'leaf');orb('flower-head',(x,y+.22,z),(.075,.05,.075),['flower','purple','whiteflower'][(i//3)%3])
# Fences around usable rim, leave waterfall opening.
category='fences'
for i in range(42):
 a=i/42*math.tau
 if .12<a<.65:continue
 x=7.9*math.cos(a);z=4.95*math.sin(a);y=height(x,z);beam('fence-post',(x,y,z),(x,y+.65,z),.07,'oak')
 b=a+.12;xx=7.9*math.cos(b);zz=4.95*math.sin(b)
 for dy in [.26,.52]:beam('fence-rail',(x,y+dy,z),(xx,height(xx,zz)+dy,zz),.045,'copper')
category='water'
mesh('pond-water',[(3.5,.43,1.65)]+[(3.5+2*math.cos(i*math.tau/48),.43,1.65+1.45*math.sin(i*math.tau/48)) for i in range(48)],[(0,i+1,(i+1)%48+1) for i in range(48)],'water')
for i in range(34):
 a=i/34*math.tau;x=3.5+2.15*math.cos(a);z=1.65+1.57*math.sin(a);orb('pond-bank',(x,.46,z),(.30,.23,.28),'rockLight')
for i in range(9):
 a=random.random()*math.tau;r=random.random();x=3.5+1.5*math.cos(a)*r;z=1.65+math.sin(a)*r;cone('lily-pad',(x,.455,z),.18,.18,.018,'moss',10);orb('lily-flower',(x,.49,z),(.06,.04,.06),'whiteflower')
# Feeder and main waterfall: named geometry used by runtime shader.
mesh('waterfall-feeder',[(4.7,1.18,.15),(5.3,1.18,.15),(4.7,.44,1),(5.3,.44,1)],[(0,1,3,2)],'foam')
mesh('pond-outlet',[(4.1,.43,2.5),(5.1,.43,2.5),(5.6,.32,4.2),(4.5,.32,4.2)],[(0,1,2,3)],'water')
mesh('waterfall-main',[(4.5,.32,4.2),(5.6,.32,4.2),(5.7,-6.0,4.6),(4.4,-6,4.6)],[(0,1,2,3)],'foam')
for i in range(20):
 x=4.52+i*.052;beam('fall-streak',(x,.34,4.21),(x+random.uniform(-.07,.07),-5.9,4.6),.015,'foam',5)
# Right windmill/lantern tower, actual rotating sails runtime.
category='tower';tx,tz=6,-.4
cone('tower-stone',(tx,1.2,tz),.65,.4,1.6,'rockLight',12);cone('tower-roof',(tx,2.55,tz),.8,0,.7,'copper',8);cone('tower-lantern',(tx,2.0,tz),.36,.36,.65,'amber',8)
for a in range(8):aa=a*math.tau/8;beam('tower-rib',(tx+.38*math.cos(aa),1.65,tz+.38*math.sin(aa)),(tx+.38*math.cos(aa),2.4,tz+.38*math.sin(aa)),.045,'copper')
category='windmill'
for a in range(4):
 aa=a*math.pi/2+.5;xx=tx+math.cos(aa)*.9;yy=3.1+math.sin(aa)*.9;beam('sail-arm',(tx,3.1,tz+.4),(xx,yy,tz+.4),.045,'copper');o=box('sail',(xx,yy,tz+.4),(.45,.7,.06),'oak');o.rotation_euler.y=aa
category='lanterns'
def lamp(x,y,z):
 cone('lantern-glass',(x,y,z),.11,.11,.32,'amber',6)
 for dy in [-.2,.2]:cone('lantern-cap',(x,y+dy,z),.17,.08,.10,'copper',6)
 beam('lantern-hook',(x,y+.2,z),(x,y+.4,z),.025,'iron')
for p in [(-5.9,2.35,.1),(-4.7,2.8,1),(-3.9,2.4,-.2),(-6.7,1.7,2.6),(-2.5,1.8,.65),(.4,1.8,.65),(6,2,-.4),(6.6,1.7,2.9),(-5,-1.8,3.6),(0,-4.5,1.8),(5,-2.9,2.8)]:lamp(*p)
category='machinery'
for x,y,z in [(-3.3,-1.8,4),(.3,-2.5,3.1)]:
 torus('undercroft-window-frame',(x,y,z),.45,.09,'copper');o=cone('undercroft-window',(x,y,z),.4,.4,.07,'amber',20);o.rotation_euler.x=math.pi/2
 beam('porthole-cross',(x,y-.4,z+.05),(x,y+.4,z+.05),.04,'copper');beam('porthole-cross',(x-.4,y,z+.05),(x+.4,y,z+.05),.04,'copper')
for a,b in [((-6,-1.4,3.5),(-3.3,-1.4,4)),((-3.3,-1.4,4),(-3.3,-2.5,4)),((-3.3,-2.5,4),(.3,-2.5,3.1)),((.3,-2.5,3.1),(.3,-4.2,1.5))]:beam('copper-plumbing',a,b,.10,'copper')
cone('cyan-core',(0,-4.8,.8),.4,.5,1.8,'cyan',8)
for y,r in [(-3.95,.75),(-4.8,.65),(-5.65,.38)]:torus('core-cage-ring',(0,y,.8),r,.07,'copper',False)
for i in range(8):
 a=i*math.tau/8;beam('core-cage',(math.cos(a)*.7,-3.95,.8+math.sin(a)*.7),(math.cos(a)*.38,-5.65,.8+math.sin(a)*.38),.045,'copper')
cone('core-finial',(0,-6,.8),0,.3,.65,'copper',8)

category='vegetation'
leafV=[];leafF=[]
for i in range(750):
 a=random.random()*math.tau;r=random.random()**.5*2.2;x=-5+math.cos(a)*r;z=.1+math.sin(a)*r*.85;y=3.85+random.random()*.35-.07*r
 n=len(leafV);leafV.extend([(x-.09,y,z),(x,y+.035,z-.045),(x+.10,y,z),(x,y-.025,z+.045)]);leafF.extend([(n,n+1,n+2),(n,n+2,n+3)])
mesh('individual-lantern-tree-leaves',leafV,leafF,'leafGold')

# Named origins/interaction metadata remain editable and export as empties.
category='anchors'
anchors={'door':(-1.2,.65,.5),'rest':(-3.2,height(-3.2,1.5),1.5),'hearth':(-1.6,height(-1.6,1.65),1.65),'fish':(2.5,height(2.5,3.3),3.3),'garden':(3.8,height(3.8,-.8),-.8),'chimney':(-.3,5.3,-2.9)}
for n,p in anchors.items():o=bpy.data.objects.new('anchor-'+n,None);o.location=P(p);coll(category).objects.link(o)
# Save ORIGINAL editable source before export batching.
scene=bpy.context.scene;scene.world.use_nodes=True;scene.world.node_tree.nodes.get('Background').inputs['Color'].default_value=(.008,.015,.045,1);scene.world.node_tree.nodes.get('Background').inputs['Strength'].default_value=.25
bpy.ops.object.camera_add(location=(18,-31,22));camera=bpy.context.object;camera.rotation_euler=(Vector((0,0,0))-camera.location).to_track_quat('-Z','Y').to_euler();camera.data.type='ORTHO';camera.data.ortho_scale=23;scene.camera=camera
for p,color,power,size in [((-7,-12,15),(1,.67,.32),700,10),((5,6,10),(.22,.43,1),1200,9)]:
 bpy.ops.object.light_add(type='AREA',location=p);o=bpy.context.object;o.data.color=color;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
for p,c in [((-.5,2,1.1),(1,.38,.05)),((0,-4.8,.8),(.05,.6,1)),((-5,2,.1),(1,.45,.08))]:
 bpy.ops.object.light_add(type='POINT',location=P(p));bpy.context.object.data.energy=90;bpy.context.object.data.color=c;bpy.context.object.data.shadow_soft_size=1
scene.render.engine='BLENDER_EEVEE';scene.render.resolution_x=460;scene.render.resolution_y=240;scene.render.resolution_percentage=100;scene.render.image_settings.file_format='PNG';scene.render.filepath=os.path.join(out,'reference-island-blender.png');scene.view_settings.view_transform='AgX'
# Blender 5.2 compositor node tree is scene.compositing_node_group.
try:
 scene.use_nodes=True;nodes=scene.node_tree.nodes;nodes.clear();rl=nodes.new('CompositorNodeRLayers');gl=nodes.new('CompositorNodeGlare');gl.glare_type='FOG_GLOW';gl.threshold=1.5;gl.quality='HIGH';output=nodes.new('CompositorNodeComposite');scene.node_tree.links.new(rl.outputs['Image'],gl.inputs['Image']);scene.node_tree.links.new(gl.outputs['Image'],output.inputs['Image'])
except (AttributeError,TypeError):pass
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,'reference-island.blend'));bpy.ops.render.render(write_still=True)
# Batch each collection/material, retain animation/LOD categories and named anchors.
for name,c in collections.items():
 groups={}
 for o in list(c.objects):
  if o.type=='MESH':groups.setdefault(o.data.materials[0].name,[]).append(o)
 for m,objects in groups.items():
  bpy.ops.object.select_all(action='DESELECT')
  for o in objects:o.select_set(True)
  bpy.context.view_layer.objects.active=objects[0];bpy.ops.object.join();objects[0].name=name+'__'+m;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
bpy.ops.object.select_all(action='DESELECT')
for c in collections.values():
 for o in c.objects:o.select_set(True)
bpy.ops.export_scene.gltf(filepath=os.path.join(out,'reference-island.glb'),use_selection=True,export_format='GLB',export_yup=True,export_materials='EXPORT',export_cameras=False,export_lights=False)
manifest={'version':1,'originalAuthor':'Alder / Oaken Path','license':'Original project artwork; private repository','referenceSHA256':'59afae70e2e20c410567923cfe2924e520a8f36bc5c365063020aa060986f655','units':'metres','sourceAxis':'Blender Z up; glTF Y up','anchors':anchors,'surface':'0.48 + 0.08*sin(x*0.7) + 0.045*cos(z*1.3)','bounds':[8.5,5.5],'collections':list(collections),'files':{}}
for name in ['reference-island.blend','reference-island.glb','reference-island-blender.png']:
 p=os.path.join(out,name);manifest['files'][name]={'bytes':os.path.getsize(p),'sha256':hashlib.sha256(open(p,'rb').read()).hexdigest()}
json.dump(manifest,open(os.path.join(out,'reference-island.json'),'w'),indent=2)
