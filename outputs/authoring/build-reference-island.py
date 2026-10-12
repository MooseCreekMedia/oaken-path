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
for n,c in {'soil':(.20,.13,.08),'rock':(.26,.25,.23),'rockLight':(.40,.37,.29),'grass':(.19,.31,.10),'moss':(.28,.39,.12),'leaf':(.16,.28,.07),'leafGold':(.35,.43,.09),'bark':(.22,.12,.045),'oak':(.38,.19,.07),'copper':(.44,.25,.09),'iron':(.075,.09,.11),'path':(.45,.38,.23),'flower':(.95,.72,.18),'whiteflower':(.85,.87,.65),'purple':(.48,.27,.65)}.items():mat(n,c,.55 if n=='copper' else 0)
mat('amber', (1,.40,.065),0,4);mat('cyan',(.08,.7,.95),.2,3);mat('water',(.035,.25,.39),.45,.14,.82);mat('foam',(.35,.8,1),0,.8,.7);mat('glass',(.4,.64,.39),.1,.15,.24);M['glass'].node_tree.nodes.get('Principled BSDF').inputs['Emission Color'].default_value=(1,.42,.08,1);M['glass'].node_tree.nodes.get('Principled BSDF').inputs['Emission Strength'].default_value=.5
mat('leafDeep',(.07,.16,.055));mat('leafTip',(.38,.47,.13))
# Small original painted pixel materials, embedded in both source and GLB.
for name,kind in [('grass','soil'),('rock','stone'),('rockLight','stone'),('bark','wood'),('oak','wood'),('copper','metal')]:
 image=bpy.data.images.new('Original '+name+' paint',width=128,height=128,alpha=True);pixels=[];base=M[name].diffuse_color[:3]
 for yy in range(128):
  for xx in range(128):
   n=random.random();grain=math.sin(xx*.7+math.sin(yy*.13)*2) if kind=='wood' else math.sin(xx*.9+yy*.6)*.25
   f=.78+n*.32+grain*.12
   if kind=='stone':
    f*=.75+.25*math.sin(yy*.22+math.sin(xx*.08))+.15*math.sin(xx*.13+yy*.07)
    if (yy+int(math.sin(xx*.12)*3))%23<2:f*=.52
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
def mesh(n,vs,fs,m):
 d=bpy.data.meshes.new(n);d.from_pydata([P(p) for p in vs],[],fs);d.update();uv=d.uv_layers.new(name='Original paint UV')
 for poly in d.polygons:
  for k in poly.loop_indices:
   v=vs[d.loops[k].vertex_index];uv.data[k].uv=(v[0]*.25,v[2]*.25)
 o=bpy.data.objects.new(n,d);coll(category).objects.link(o);o.data.materials.append(M[m]);return o
def box(n,p,s,m,bevel=0):
 import bmesh
 bm=bmesh.new();bmesh.ops.create_cube(bm,size=1)
 for v in bm.verts:v.co.x*=s[0];v.co.y*=s[2];v.co.z*=s[1]
 if bevel:bmesh.ops.bevel(bm,geom=list(bm.edges),offset=bevel,segments=1,affect='EDGES',clamp_overlap=True)
 bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));d=bpy.data.meshes.new(n);bm.to_mesh(d);bm.free();o=bpy.data.objects.new(n,d);o.location=P(p);coll(category).objects.link(o);o.data.materials.append(M[m]);return o
def orb(n,p,s,m,sub=1):
 import bmesh
 bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=1);d=bpy.data.meshes.new(n);bm.to_mesh(d);bm.free();o=bpy.data.objects.new(n,d);o.location=P(p);o.scale=(s[0],s[2],s[1]);coll(category).objects.link(o);o.data.materials.append(M[m]);return o
def cone(n,p,r1,r2,h,m,verts=9):
 v=[(r*math.cos(i*math.tau/verts),y,r*math.sin(i*math.tau/verts)) for r,y in [(r1,-h/2),(r2,h/2)] for i in range(verts)]
 f=[tuple(range(verts-1,-1,-1)),tuple(range(verts,2*verts))]+[(i,(i+1)%verts,(i+1)%verts+verts,i+verts) for i in range(verts)]
 o=mesh(n,v,[tuple(reversed(face)) for face in f],m);o.location=P(p);return o
def beam(n,a,b,r,m,verts=8):
 a,b=Vector(P(a)),Vector(P(b));d=b-a;o=cone(n,(0,0,0),r,r,d.length,m,verts);o.location=(a+b)/2;o.rotation_euler=d.to_track_quat('Z','Y').to_euler();return o
def torus(n,p,r,t,m,rotate=True):
 v=[];f=[];N=20;K=5
 for i in range(N):
  a=i*math.tau/N
  for j in range(K):
   b=j*math.tau/K;v.append(((r+t*math.cos(b))*math.cos(a),t*math.sin(b),(r+t*math.cos(b))*math.sin(a)))
 for i in range(N):
  for j in range(K):f.append((i*K+j,((i+1)%N)*K+j,((i+1)%N)*K+(j+1)%K,i*K+(j+1)%K))
 o=mesh(n,v,[tuple(reversed(face)) for face in f],m);o.location=P(p)
 if rotate:o.rotation_euler.x=math.pi/2
 return o

# Quiet continuous height; same exact function exported for runtime grounding.
def height(x,z):return .48+.08*math.sin(x*.7)+.045*math.cos(z*1.3)
N=64;rings=[(1,0),(.98,-.5),(.89,-1.65),(.68,-3.1),(.38,-4.25),(.10,-5)]
vs=[]
for j,(r,y) in enumerate(rings):
 for i in range(N):
  a=i/N*math.tau;noise=1+.035*math.sin(a*5)+.025*math.cos(a*9);x=8.5*r*math.cos(a)*noise;z=5.5*r*math.sin(a)*noise;vs.append((x,height(x,z) if j==0 else y+.22*math.sin(a*7+j)+random.uniform(-.18,.18),z))
for j in range(len(rings)-1):mesh('cliff-layer-'+str(j),vs[j*N:(j+2)*N],[(i,(i+1)%N,(i+1)%N+N,i+N) for i in range(N)],'soil' if j==0 else 'rock' if j%2 else 'rockLight')
# Top patch triangulation, pond opening rather than grass beneath water.
vs=[];fs=[];R=26
for j in range(R+1):
 for i in range(N):
  a=i/N*math.tau;r=j/R;noise=1+.035*math.sin(a*5)+.025*math.cos(a*9);x=8.5*r*math.cos(a)*noise;z=5.5*r*math.sin(a)*noise;vs.append((x,height(x,z),z))
for j in range(R):
 for i in range(N):
  ids=[j*N+i,j*N+(i+1)%N,(j+1)*N+(i+1)%N,(j+1)*N+i];cx=sum(vs[k][0] for k in ids)/4;cz=sum(vs[k][2] for k in ids)/4
  if ((cx-3.5)/2.0)**2+((cz-1.65)/1.45)**2>1 and not (4.1<cx<5.7 and 2.4<cz<5.0):fs.append(ids)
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
for start,end in [((-1.2,.3),(-4.1,3.1)),((-4.1,3.1),(2.5,3.2)),((2.5,3.2),(5,-.6)),((-1.2,.3),(4,-.8))]:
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
  for j in range(7):
   yy=y+h*(.22+j*.10);rr=h*(.25-j*.028)
   for k in range(7):
    aa=k*math.tau/7+j*.65;ex=x+math.cos(aa)*rr;ez=z+math.sin(aa)*rr;ey=yy-.17*h
    beam('pine-branch',(x,yy,z),(ex,ey,ez),.028,'bark',5)
    for t in [.40,.72,1.0]:
     px=x+(ex-x)*t;pz=z+(ez-z)*t;py=yy+(ey-yy)*t
     orb('pine-needle-spray',(px,py+.07,pz),(rr*.35,.25,rr*.25),'leafTip' if (j+k)%5==0 else 'leafDeep' if k%3==0 else 'leaf',1)
  cone('pine-leader',(x,y+h*.91,z),.20,0,h*.36,'leaf',7)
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
mesh('pond-outlet',[(4.1,.43,2.5),(5.1,.43,2.5),(5.6,.43,4.9),(4.5,.43,4.9)],[(0,1,2,3)],'water')
mesh('waterfall-main',[(4.5,.43,4.9),(5.6,.43,4.9),(5.7,-6.0,5.3),(4.4,-6,5.3)],[(0,1,2,3)],'foam')
for i in range(20):
 x=4.52+i*.052;beam('fall-streak',(x,.44,4.91),(x+random.uniform(-.07,.07),-5.9,5.3),.015,'foam',5)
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

# Corrective architectural/terrain layers, not a second scene.
category='undercroft'
mat('undercroftStone',(.28,.29,.36));mat('slate',(.19,.24,.32));mat('verdigris',(.12,.34,.31),.6);mat('warmPlaster',(.49,.34,.17))
# Real suspended masonry rooms: inset into the cliff, bays project through it.
for x,y,z,sx,sy,sz in [(-3.7,-1.5,3.5,2.4,1.9,1.4),(-.8,-2.4,3.25,2.1,1.8,1.2),(2,-2.8,2.9,1.6,1.5,1.15),(-2.3,-3.45,1.8,2.6,1.25,1.5)]:
 box('undercroft-room',(x,y,z),(sx,sy,sz),'undercroftStone',.12)
 # masonry reveal and stepped supporting cornices
 for yy,rr in [(y+sy/2,.10),(y-sy/2,.18)]:box('room-cornice',(x,yy,z+.08),(sx+.25,.16,sz+.15),'copper',.04)
 for k in range(5):
  yy=y-sy/2+(k+.5)*sy/5
  for j in range(4):
   xx=x-sx/2+(j+.5+(k%2)*.16)*sx/4
   box('chamber-masonry',(xx,yy,z+sz/2+.025),(sx/4-.035,sy/5-.025,.08),'slate' if (j+k)%3 else 'rockLight',.025)
 # front circular, explicitly framed luminous window in a stone chamber
 front=z+sz/2+.09;r=min(.56,sy*.31)
 torus('chamber-round-frame',(x,y+.05,front),r,.10,'copper')
 o=cone('chamber-round-glass',(x,y+.05,front+.025),r-.09,r-.09,.035,'amber',24);o.rotation_euler.x=math.pi/2
 for dx in [-.18,.18]:beam('window-brass-stile',(x+dx,y-r+.15,front+.07),(x+dx,y+r-.05,front+.07),.026,'copper')
 beam('window-brass-cross',(x-r+.1,y+.05,front+.07),(x+r-.1,y+.05,front+.07),.04,'copper')
# Layered circular engine room below the rooms; legible cage around cyan chamber.
cone('engine-cornice',(0,-3.8,.8),1.05,1.25,.24,'copper',16)
cone('engine-chamber',(0,-4.05,.8),.95,.95,.18,'slate',16)
cone('engine-luminous-heart',(0,-4.85,1.02),.55,.68,1.65,'cyan',12)
for yy,rr in [(-3.9,1.08),(-4.15,.98),(-5.25,.77),(-5.6,.58)]:torus('engine-band',(0,yy,.8),rr,.09,'copper',False)
for i in range(12):
 a=i*math.tau/12;beam('engine-window-frame',(math.cos(a)*1.03,-3.95,.8+math.sin(a)*1.03),(math.cos(a)*.58,-5.6,.8+math.sin(a)*.58),.055,'copper')
cone('lower-keel',(0,-5.85,.8),.18,.64,.55,'verdigris',12)
# Buttresses support rooms and taper into the suspended engine.
for x,z in [(-4,3.5),(-2,3.8),(1,3.5),(3,2.8),(-3,-2),(2,-2)]:
 beam('ornamental-strut',(x,-1.1,z),(x*.32,-4.5,z*.4),.14,'copper')
 for k in range(3):
  t=.25+k*.22;orb('strut-joint',(x*(1-.68*t),-1.1-3.4*t,z*(1-.6*t)),(.2,.16,.2),'verdigris')
# Exposed pipe elbows and regular coupling collars, encircling the rooms.
for a,b in [((-6,-1.2,3.9),(-3.8,-1.2,4.35)),((-3.8,-1.2,4.35),(-3.8,-2.5,4.35)),((-3.8,-2.5,4.35),(-.8,-2.9,3.98)),((-.8,-2.9,3.98),(1.9,-3.15,3.55))]:
 beam('main-steam-pipe',a,b,.16,'copper',12)
 for k in range(6):
  t=k/5;p=tuple(a[j]+(b[j]-a[j])*t for j in range(3));q=tuple(p[j]+(b[j]-a[j])*.018 for j in range(3));beam('pipe-coupling',p,q,.21,'verdigris',12)
# Hanging chains and lamps under ledges (each attached, not random stars).
for x,y,z in [(-5.7,-1.9,3.4),(-2.4,-3.4,3.8),(2.8,-3.1,3.0),(5.6,-2.1,1.7)]:
 beam('lamp-chain',(x,y+.65,z),(x,y-.1,z),.023,'iron');lamp(x,y-.35,z)
category='terrain'
# Broken projecting shelves: layered edges interrupt the smooth cone silhouette.
for i in range(28):
 a=i/28*math.tau;r=1+random.uniform(-.055,.035);x=8.25*r*math.cos(a);z=5.35*r*math.sin(a);yy=random.uniform(-.85,-.2)
 orb('cliff-cap-ledge',(x,yy,z),(random.uniform(.48,.86),random.uniform(.34,.62),random.uniform(.36,.60)),'rockLight',2)
 for j in range(3):
  q=yy-.42-j*.45;orb('layered-cliff-slab',(x*(1+j*.005),q,z*(1+j*.004)),(.50-j*.06,.22,.38),'undercroftStone' if j%2 else 'rockLight',1)
# Truly detached fragments at multiple depths, separate from main landmass.
for x,y,z,sx,sy,sz in [(-9.3,-2.9,2,.55,.85,.5),(-7.2,-5.5,4.6,.55,.8,.45),(8.9,-3.2,0,.5,.7,.4),(6.7,-5.9,4,.38,.6,.35),(-4,-6.6,1,.34,.55,.3)]:
 orb('floating-rock-fragment',(x,y,z),(sx,sy,sz),'rockLight',2);orb('fragment-moss-cap',(x,y+sy*.6,z),(sx*.8,.1,sz*.8),'moss',1)
# Densely clustered moss/vines, authored in coherent bands not blanket noise.
category='vegetation'
for i in range(110):
 a=random.random()*math.tau;x=8.0*math.cos(a);z=5.12*math.sin(a)
 if .4<a<.8:continue
 yy=height(x,z);orb('rim-shrub',(x,yy+.12,z),(.3,.22,.30),'leaf' if i%3 else 'leafTip',1)
 if i%2==0:
  for k in range(5):
   orb('hanging-ivy-cluster',(x*(1-.012*k),yy-.2-k*.31,z*(1-.012*k)),(.19,.24,.19),'leafDeep' if k%3 else 'leaf',1)
# Distinct planted flower beds: larger petals, dark foliage beneath for contrast.
for cx,cz in [(-6,2.1),(-3.5,.9),(.9,1.3),(5.7,2.9),(6.4,-1.4),(-2.9,-.2)]:
 for i in range(13):
  x=cx+random.uniform(-.45,.45);z=cz+random.uniform(-.35,.35);y=height(x,z);orb('garden-leaf-cluster',(x,y+.10,z),(.14,.16,.14),'leafDeep');beam('garden-flower-stem',(x,y,z),(x,y+.3,z),.012,'leaf')
  for k in range(5):
   a=k*math.tau/5;orb('garden-petal',(x+math.cos(a)*.055,y+.31,z+math.sin(a)*.055),(.065,.025,.045),'whiteflower' if i%3 else 'purple')
  orb('flower-center',(x,y+.33,z),(.035,.02,.035),'flower')
category='home'
# Copper eaves/corbel detailing gives the A-frame a designed outline.
for sign in [-1,1]:
 beam('deep-roof-fascia',(hx+sign*(w+.14),base-.10,hz-2),(hx,base+ridge+.10,hz-2),.16,'copper')
 beam('front-carved-fascia',(hx+sign*(w+.14),base-.10,hz+2),(hx,base+ridge+.10,hz+2),.16,'copper')
 for k in range(9):
  t=k/9;xx=hx+sign*w*(1-t);yy=base+ridge*t;box('fascia-stud',(xx,yy,hz+2.07),(.1,.10,.07),'amber' if k%4==0 else 'verdigris',.018)
# Hearth-side greenhouse low windows and stable porch planter boxes.
for z0 in [hz-1.35,hz-.45,hz+.45,hz+1.35]:
 box('greenhouse-sill',(hx+w-.12,.85,z0),(.22,.18,.82),'copper',.03)
for xx in [hx-1.7,hx+1.7]:
 box('porch-planter',(xx,1.0,.62),(.58,.38,.38),'oak',.04)
 for k in range(4):orb('porch-plant',(xx-.20+k*.13,1.29,.62),(.16,.22,.13),'moss')
# Porch boards and handrails/risers make entry legible in Watch.
for k in range(16):beam('porch-board-seam',(hx-2.2+k*.28,.805,.02),(hx-2.2+k*.28,.805,.92),.012,'bark',4)
for sign in [-1,1]:
 x=hx+sign*.83;beam('stairs-handrail',(x,1.2,.9),(x,.7,1.8),.045,'copper');beam('stairs-newel',(x,.25,1.8),(x,.7,1.8),.055,'oak')
# Lived-in entry: stacked firewood, broom, cup and pots.
for k in range(7):beam('split-firewood',(hx-2.2+(k%3)*.16,.85+(k//3)*.14,.24),(hx-2.2+(k%3)*.16,.85+(k//3)*.14,.7),.08,'bark')
beam('entry-broom',(hx+1.7,.9,.35),(hx+1.9,2.0,.12),.028,'oak')
category='water'
# Rock-defined source, raised lip and separated foamy ribbons with an actual bend.
for x,z in [(4.55,.02),(5.35,.02),(4.48,.42),(5.45,.42)]:orb('feeder-rock',(x,.85,z),(.30,.52,.25),'rockLight',2)
for x,z in [(4.35,3.3),(5.55,3.3),(4.4,4.65),(5.65,4.65)]:orb('outlet-lip-rock',(x,.33,z),(.23,.22,.3),'rockLight',2)
for i in range(12):
 x=4.53+i*.087;v=[]
 for j in range(13):
  t=j/12;xx=x+math.sin(t*6+i)*.028;yy=.44-6.5*t;zz=4.9+.45*math.sin(t*math.pi/2)
  v.extend([(xx-.025,yy,zz),(xx+.025,yy,zz)])
 mesh('flowing-ribbon',v,[(j*2,j*2+1,j*2+3,j*2+2) for j in range(12)],'foam')

# Stair tops rise above grass and meet the porch rather than disappearing underground.
steps=sorted([o for o in collections['home'].objects if o.name.startswith('entrance-step')],key=lambda o:o.location.y,reverse=True)
for i,o in enumerate(steps):o.location.z=.72-.06*i

# Break the broadleaf canopy into real overlapping depth, not a flat foliage disc.
for o in collections['vegetation'].objects:
 if o.name.startswith('individual-lantern-tree-leaves'):
  for v in o.data.vertices:v.co.z+=.5*math.sin(v.co.x*1.1-v.co.y*.9)+.3*math.cos(v.co.y*2.8)
# Raise undercroft bays beyond the cliff skin rather than burying their windows.
for o in collections['undercroft'].objects:o.location.y-=.65
# One cyan chamber, not overlapping old and new engines.
for o in list(collections['machinery'].objects):
 if o.name.startswith(('cyan-core','core-cage','core-finial')):bpy.data.objects.remove(o,do_unlink=True)
# Detached fragments have their own LOD/bounds category; they are not walkable ground.
for o in list(collections['terrain'].objects):
 if o.name.startswith(('floating-rock-fragment','fragment-moss-cap')):
  collections['terrain'].objects.unlink(o);coll('fragments').objects.link(o)

# P1.4 crafted silhouette: fine leaf sprays replace broad low-poly crown masses.
# Geometry is original and editable, exported through the same material batching.
category='vegetation'
for o in list(collections['vegetation'].objects):
 if o.name.startswith(('broadleaf-canopy','individual-lantern-tree-leaves')):bpy.data.objects.remove(o,do_unlink=True)
mat('leafSun',(.48,.54,.13));mat('leafCool',(.13,.29,.16));mat('rose',(.78,.34,.34));mat('glassHoney',(.60,.71,.56),.05,.10,.24)
# Branchlets carry spatially clustered leaves instead of one flat canopy disk.
leafGroups={k:([],[]) for k in ['leaf','leafGold','leafSun','leafCool']}
for cluster in range(40):
 a=cluster*2.39996;r=.35+1.85*math.sqrt((cluster+.5)/40);cx=-5+math.cos(a)*r;cz=.1+math.sin(a)*r*.86;cy=3.85+.85*(1-r/2.3)+random.uniform(-.22,.22)
 beam('tree-fine-branch',(-5,2.25,.1),(cx,cy-.18,cz),.045,'bark',6)
 for j in range(90):
  az=random.random()*math.tau;rr=random.random()**.5*.58;x=cx+math.cos(az)*rr;z=cz+math.sin(az)*rr;y=cy+random.uniform(-.28,.32)
  size=random.uniform(.10,.23);key=['leafCool','leaf','leafGold','leafSun'][(j+cluster)%4];v,f=leafGroups[key];n=len(v);dx=math.cos(az)*size;dz=math.sin(az)*size
  v.extend([(x-dx,y,z-dz),(x-dz*.5,y+.035,z+dx*.5),(x+dx,y-.02,z+dz),(x+dz*.5,y-.025,z-dx*.5)]);f.extend([(n,n+1,n+2),(n,n+2,n+3)])
for key,(v,f) in leafGroups.items():mesh('crafted-oak-leaves-'+key,v,f,key)
# Gnarled, flared root feet and bark ribs give the lantern tree a tangible trunk.
for i in range(11):
 a=i*math.tau/11;beam('oak-root-buttress',(-5+math.cos(a)*.2,1.0,.1+math.sin(a)*.2),(-5+math.cos(a)*.95,height(-5,.1),.1+math.sin(a)*.8),.095,'bark',7)
 beam('oak-bark-ridge',(-5+math.cos(a)*.29,.8,.1+math.sin(a)*.29),(-5+math.cos(a)*.18,2.7,.1+math.sin(a)*.18),.035,'oak',5)
# Fern rosettes, flowers and leaves on the cliff rim provide layered fine silhouettes.
for i in range(170):
 a=random.random()*math.tau;x=7.8*math.cos(a);z=4.85*math.sin(a);y=height(x,z)
 if .43<a<.8:continue
 for k in range(5):
  az=k*math.tau/5+i;dx=math.cos(az)*.21;dz=math.sin(az)*.21
  mesh('fern-frond',[(x,y+.03,z),(x+dx*.5-dz*.12,y+.22,z+dz*.5+dx*.12),(x+dx,y+.12,z+dz),(x+dx*.5+dz*.12,y+.22,z+dz*.5-dx*.12)],[(0,1,2),(0,2,3)],'leafGold' if i%4==0 else 'leafCool')
 if i%3==0:
  for k in range(4):
   az=k*1.57;orb('rim-blossom',(x+math.cos(az)*.035,y+.24,z+math.sin(az)*.035),(.04,.025,.04),'whiteflower' if i%2 else 'rose')
# True shingle quads follow the roof plane; no rotated bars floating across the ridge.
category='home'
for o in list(collections['home'].objects):
 if o.name.startswith('roof-shingle'):bpy.data.objects.remove(o,do_unlink=True)
for j in range(20):
 t0=j/20;t1=(j+1.14)/20
 for k in range(10):
  z0=hz-depth/2+k*depth/10;z1=z0+depth/10-.018
  mesh('hand-cut-roof-shingle',[(hx-w*(1-t0)-.025,base+ridge*t0+.045,z0),(hx-w*(1-t1)-.025,base+ridge*t1+.045,z0),(hx-w*(1-t1)-.025,base+ridge*t1+.045,z1),(hx-w*(1-t0)-.025,base+ridge*t0+.045,z1)],[(0,1,2,3)],'copper' if (j+k)%7==0 else 'bark')
# Honey-lit greenhouse: planted silhouettes behind real translucent glazing.
for j in range(5):
 for k in range(7):
  t=(j+.5)/5;x=hx+w*(1-t)-.10;y=base+ridge*t-.13;z=hz-depth/2+(k+.5)*depth/7
  orb('glasshouse-leaf',(x,y,z),(.14,.20,.17),'leafSun' if (j+k)%2 else 'moss',2)
  if (j+k)%3==0:orb('glasshouse-fruit',(x+.06,y-.08,z),(.065,.065,.065),'flower',2)
for k in range(6):
 z0=hz-depth/2+(k+.5)*depth/6
 box('greenhouse-side-lit-pane',(hx+w-.03,1.04,z0),(.035,.65,.49),'glassHoney')
 beam('side-window-stile',(hx+w+.02,.68,z0+.26),(hx+w+.02,1.42,z0+.26),.035,'copper')
# Faceted architraves, sill corbels and chimney masonry.
for xx in [hx-1.25,hx+1.25]:
 box('window-sill',(xx,.96,.10),(.8,.10,.20),'copper',.025)
 for sign in [-1,1]:beam('window-carved-frame',(xx+sign*.34,1.0,.12),(xx+sign*.34,2.12,.12),.065,'oak')
for yy in [3.4,3.65,3.9,4.15,4.4,4.65,4.9,5.15]:
 for j in range(3):box('chimney-individual-brick',(hx+.7+j*.19,yy,hz-1.40),(.17,.22,.07),'rockLight' if j%2 else 'path',.018)
# Lived-in outdoor furniture at the rear garden; not phantom interaction targets.
category='fences'
for x,z in [(5.4,-1.6),(-6.5,1.0)]:
 box('garden-bench-seat',(x,.98,z),(.9,.12,.38),'oak',.03)
 for sign in [-1,1]:beam('garden-bench-leg',(x+sign*.34,height(x,z),z),(x+sign*.34,.98,z),.06,'bark')
# Richer shore: reeds, pebbles, lily petals and floating moving-light ribbons.
category='water'
for i in range(60):
 a=i*math.tau/60;x=3.5+2.16*math.cos(a);z=1.65+1.59*math.sin(a)
 if 1<a<1.55:continue
 orb('shore-pebble',(x+random.uniform(-.15,.15),.56,z+random.uniform(-.10,.10)),(.075,.06,.09),'path' if i%3 else 'rock')
 if i%4==0:
  for k in range(3):beam('shore-reed',(x,.47,z),(x+.05*k,.83+.1*k,z+.03*k),.012,'leafGold',4)
for i in range(26):
 x=random.uniform(2.2,4.8);z=random.uniform(.7,2.7)
 if ((x-3.5)/1.8)**2+((z-1.65)/1.2)**2>1:continue
 mesh('amber-water-glint',[(x-.05,.456,z),(x+.12,.456,z),(x+.09,.456,z+.025),(x-.02,.456,z+.025)],[(0,1,2,3)],'amber' if i%3 else 'foam')
# A segmented curtain flows clear of the rock; a mist crown marks its lower reach.
for i in range(8):
 x=4.55+i*.13
 orb('waterfall-spray',(x,-5.9+random.uniform(-.18,.18),5.35),(.15,.09,.15),'foam',1)
# Copper plates, rivets and layered bevels make the underside a crafted artifact.
category='undercroft'
for i in range(16):
 a=i*math.tau/16;x=math.cos(a)*1.04;z=.8+math.sin(a)*1.04
 orb('engine-rivet',(x,-4.12,z),(.07,.07,.07),'verdigris',2)
 beam('engine-cap-strut',(x,-3.84,z),(x*.55,-3.3,.8+(z-.8)*.55),.045,'copper')
for x,y,z in [(-4.3,-1.6,4.91),(-1.4,-2.3,4.63),(1.45,-2.8,4.23)]:
 for k in range(6):orb('chamber-frame-rivet',(x+k*.18,y+.65,z),(.045,.045,.035),'verdigris',1)
# A real inclined planting bed under the glazed slope prevents the distant
# opposite roof showing through every pane. Leaves stand above its warm soil.
category='home';mat('greenhouseEarth',(.32,.19,.045),0,.25)
mesh('greenhouse-inclined-bed',[(hx+w-.11,base-.08,hz-depth/2+.03),(hx-.04,base+ridge-.18,hz-depth/2+.03),(hx-.04,base+ridge-.18,hz+depth/2-.03),(hx+w-.11,base-.08,hz+depth/2-.03)],[(0,1,2,3)],'greenhouseEarth')
# Thin rooted fracture plates break the too-regular lower rock outline.
category='terrain'
for i in range(80):
 a=i*2.39996;yy=-.8-(i%7)*.45;r=.97+yy*.055;x=8.3*r*math.cos(a);z=5.35*r*math.sin(a)
 orb('fractured-cliff-scale',(x,yy,z),(.30+random.random()*.23,.28+random.random()*.32,.24+random.random()*.17),'rock' if i%3 else 'rockLight',2)
category='vegetation'
for i in range(50):
 a=i*2.39996;yy=-.3-(i%4)*.30;x=8.25*math.cos(a);z=5.30*math.sin(a)
 for k in range(5):
  dx=math.sin(a+k)*.10;dz=math.cos(a+k)*.10;mesh('cliff-ivy-leaf',[(x-dx,yy-k*.19,z-dz),(x+.10,yy+.05-k*.19,z),(x+dx,yy-.10-k*.19,z+dz),(x-.10,yy-.04-k*.19,z)],[(0,1,2),(0,2,3)],'leafGold' if i%4 else 'leafCool')
# P1.4 material treatment: warm cut stone, copper highlights, textured foliage.
for key in ['path','rockLight','oak','copper']:
 M[key].node_tree.nodes.get('Principled BSDF').inputs['Roughness'].default_value=.58 if key=='copper' else .76
M['glass'].node_tree.nodes.get('Principled BSDF').inputs['Emission Strength'].default_value=.85

# Named origins/interaction metadata remain editable and export as empties.
category='anchors'
anchors={'door':(-1.2,.65,.5),'rest':(-4.1,height(-4.1,3.1),3.1),'hearth':(-2.5,height(-2.5,3.25),3.25),'fish':(2.5,height(2.5,3.3),3.3),'garden':(3.8,height(3.8,-.8),-.8),'chimney':(-.3,5.3,-2.9)}
for n,p in anchors.items():o=bpy.data.objects.new('anchor-'+n,None);o.location=P(p);coll(category).objects.link(o)
# A broader cottage silhouette, preserving actual entrance height and center anchor.
bpy.context.view_layer.update()
for o in collections['home'].objects:
 if o.type!='MESH':continue
 world=o.matrix_world.copy();inv=world.inverted()
 for v in o.data.vertices:
  p=world@v.co;p.x=hx+(p.x-hx)*1.25;v.co=inv@p
# P1.5 image-locked large-form reconstruction. All editable source geometry.
# Broader glasshouse, more planted depth, lower roof pitch and deliberate stage frontage.
for o in collections['home'].objects:
 if o.type!='MESH':continue
 world=o.matrix_world.copy();inv=world.inverted()
 for v in o.data.vertices:
  p=world@v.co
  p.x=hx+(p.x-hx)*1.08
  p.y=-hz+(p.y+hz)*1.45
  if p.z>base:p.z=base+(p.z-base)*.86
  v.co=inv@p
# Remove the opaque inclined mock planting plane; plants and shelves now occupy real depth.
for o in list(collections['home'].objects):
 if o.name.startswith('greenhouse-inclined-bed'):bpy.data.objects.remove(o,do_unlink=True)
# Deepen the inhabited cliff, lower taper and mechanical center together.
for name in ['terrain','undercroft','machinery','fragments']:
 for o in collections[name].objects:
  if o.type!='MESH':continue
  world=o.matrix_world.copy();inv=world.inverted()
  for v in o.data.vertices:
   p=world@v.co
   if p.z<0:p.z*=1.28
   # Irregular width and terraces replace the repeated straight chamber row.
   if name=='undercroft':
    p.y-=.38*math.sin(p.x*.62)
    p.z+=.28*math.sin(p.x*.81)
   v.co=inv@p
# Unify the underside into two principal rooms; remaining chambers recede into shadow.
category='undercroft'
for o in collections['undercroft'].objects:
 if o.name.startswith(('chamber-round-glass','chamber-round-frame','window-brass')) and o.location.x>-.2:
  o.hide_render=True
  o.hide_viewport=True
# Arched copper maintenance gallery on the front-left rock face.
for j in range(11):
 a=j*math.pi/10;x=-3.3+math.cos(a)*.92;y=-2.25+math.sin(a)*.92;z=4.65
 orb('gallery-voussoir',(x,y,z),(.20,.20,.18),'rockLight',2)
for x in [-4.22,-2.38]:beam('gallery-side-column',(x,-2.25,4.65),(x,-3.1,4.65),.15,'copper')
torus('great-amber-room',(-3.3,-2.8,4.66),.68,.12,'copper')
o=cone('great-room-glass',(-3.3,-2.8,4.67),.57,.57,.05,'amber',32);o.rotation_euler.x=math.pi/2
beam('great-room-mullion',(-3.3,-3.37,4.72),(-3.3,-2.23,4.72),.045,'oak')
beam('great-room-cross',(-3.88,-2.8,4.72),(-2.72,-2.8,4.72),.045,'oak')
# Tall organic bedrock buttresses; coherent stratum rather than scattered identical rocks.
category='terrain'
for i in range(19):
 a=i*math.tau/19+.06;xx=7.6*math.cos(a);zz=4.85*math.sin(a);yy=-1.1-(i%3)*.45
 o=orb('rooted-basalt-buttress',(xx,yy,zz),(.65,1.25+(i%4)*.2,.53),'rockLight' if i%4==0 else 'rock',2)
 o.rotation_euler.y=.22*math.sin(a*3)
# Roots are connected to upper land and follow fractured cliff to the undercroft.
category='vegetation'
for i in range(22):
 a=i*math.tau/22;xx=8.0*math.cos(a);zz=5.1*math.sin(a);prev=(xx,.35,zz)
 for j in range(7):
  q=j/6;nxt=(xx*(1-.13*q)+math.sin(a+j*.9)*.12,-.18-j*.55,zz*(1-.11*q))
  beam('living-cliff-root',prev,nxt,.07*(1-q*.72),'bark',7);prev=nxt
# Warm greenhouse nursery: descending shelves, distinct leaves and fruit visible behind panes.
category='home'
for row in range(3):
 xx=hx+.65+row*.70;yy=1.1+(.8-row*.22);zz=hz
 box('nursery-shelf',(xx,yy,zz),(.56,.10,4.3),'oak',.025)
 for k in range(10):
  z=hz-2.05+k*.43;cone('nursery-pot',(xx,yy+.17,z),.14,.18,.26,'copper',10)
  for j in range(4):
   a=j*1.57+k;orb('nursery-leaf',(xx+math.cos(a)*.12,yy+.42+(.06*j),z+math.sin(a)*.12),(.10,.22,.08),'leafSun' if j%2 else 'moss',2)
  if k%2==0:orb('nursery-fruit',(xx+.10,yy+.37,z+.08),(.07,.08,.07),'flower',2)
# Actual underside attached dangling chains.
category='undercroft'
for x,y,z in [(-6.4,-1.8,3.4),(-1.8,-4.2,3.1),(5.9,-2.1,3.5)]:
 for j in range(7):
  o=torus('forged-chain-link',(x,y-j*.15,z),.095,.018,'iron');o.rotation_euler.z=(j%2)*math.pi/2
 lamp(x,y-1.3,z)
# Continuous curved main fall; suppress the old flat banner.
category='water'
for o in list(collections['water'].objects):
 if o.name.startswith(('waterfall-main','flowing-ribbon','fall-streak')):bpy.data.objects.remove(o,do_unlink=True)
for i in range(17):
 xx=4.48+i*.066;vs0=[]
 for j in range(25):
  t=j/24;y=.43-8.25*t;z=4.84+.42*(1-math.exp(-t*12))+.18*t*t
  x=xx+math.sin(t*8+i*.8)*(.025+.035*t);width=.048 if i%3 else .072
  vs0.extend([(x-width,y,z),(x+width,y,z)])
 mesh('riverfall-stream',vs0,[(j*2,j*2+1,j*2+3,j*2+2) for j in range(24)],'foam' if i%3==0 else 'water')
# Use colored foliage and stone with restrained microtexture, rather than flat dark facets.
for key in ['leaf','leafGold','leafSun','leafCool','leafDeep','moss']:
 pr=M[key].node_tree.nodes.get('Principled BSDF');pr.inputs['Roughness'].default_value=.88
for key in ['amber','cyan']:
 M[key].node_tree.nodes.get('Principled BSDF').inputs['Emission Strength'].default_value=2.4 if key=='amber' else 3.2
M['glass'].node_tree.nodes.get('Principled BSDF').inputs['Roughness'].default_value=.16
M['glass'].node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=.18
M['glass'].node_tree.nodes.get('Principled BSDF').inputs['Emission Strength'].default_value=.08

# Living V1: one navigable house, source rooms and truthful cutaway groups.
# Replaces the decorative P13-P15 cottage, not a second building or scene.
for name in ['home']:
 for obj in list(collections[name].objects):bpy.data.objects.remove(obj,do_unlink=True)
# Decorative stone-room blocks and luminous fake facades are replaced by hollow rooms.
for name in ['undercroft','machinery']:
 for obj in list(collections[name].objects):
  if obj.name.startswith(('undercroft-room','chamber-','room-cornice','great-','gallery-','undercroft-window','porthole-')):bpy.data.objects.remove(obj,do_unlink=True)
mat('plaster',(.53,.40,.27));mat('linen',(.46,.52,.43));mat('tile',(.32,.43,.40));mat('books',(.43,.19,.17))
# House footprint [-4.1,1.7] x [-4.1,0.65], 2.55m lower room,2m loft.
hx=-1.2;front=.65;back=-4.1;floor=.78;loft=3.25;top=5.8;half=2.9
category='house_shell'
# Open entrance and actual glazed front openings; warm light comes from inside.
for x,ww in [(-3.65,.9),(1.25,.9)]:box('entry-stone-pier',(x,1.9,front),(ww,2.4,.20),'rockLight',.04)
box('front-header',(hx,3.1,front),(5.8,.25,.20),'oak',.04)
box('rear-wall',(hx,1.95,back),(5.8,2.4,.18),'plaster',.025)
# Rear door to utility landing is explicitly sealed, no implied route.
box('sealed-service-hatch',(-3.2,1.65,back-.12),(.82,1.7,.12),'bark');beam('sealed-hatch-brace',(-3.55,1.1,back-.2),(-2.85,2.2,back-.2),.05,'copper')
for x in [-4.1,1.7]:
 box('side-dado',(x,1.08,-1.7),(.18,.6,4.75),'rockLight',.03)
 for z in [-3.9,-2.7,-1.5,-.3,.5]:beam('house-column',(x,.8,z),(x,3.25,z),.11,'oak')
 beam('side-header',(x,3.18,-4.2),(x,3.18,.8),.12,'oak')
# Floor has a real stair opening on left rear; no phantom staircase through solid floor.
category='house_floor'
box('ground-floor-main',(-.7,.71,-1.7),(4.8,.14,4.75),'oak')
box('ground-floor-left-front',(-3.6,.71,-.3),(1,.14,1.9),'oak')
category='house_glass'
for x in [-2.8,.4]:
 box('front-window',(x,1.95,front),(.95,1.65,.025),'glassHoney')
 for dx in [-.5,0,.5]:beam('front-window-stile',(x+dx,1.1,front+.04),(x+dx,2.8,front+.04),.035,'copper')
 beam('front-window-cross',(x-.5,1.9,front+.04),(x+.5,1.9,front+.04),.035,'copper')
for x in [-4.1,1.7]:
 for z in [-3.35,-2.15,-.95,.15]:box('conservatory-window',(x,2.15,z),(.025,1.6,1.0),'glass')
# Roof carpentry and real broad glazed greenhouse plane.
category='house_roof'
for sign in [-1,1]:
 for k in range(13):
  z=back+k*(front-back)/12;beam('roof-rafter',(hx+sign*3.03,3.10,z),(hx,top,z),.08,'copper')
 for j in range(12):
  t0=j/12;t1=(j+1)/12
  for k in range(12):
   z0=back+k*(front-back)/12;z1=z0+(front-back)/12-.022
   a=(hx+sign*3.04*(1-t0),3.10+(top-3.1)*t0,z0);b=(hx+sign*3.04*(1-t1),3.10+(top-3.1)*t1,z0)
   mesh('roof-pane' if sign>0 else 'hand-laid-shingle',[a,b,(b[0],b[1],z1),(a[0],a[1],z1)],[(0,1,2,3)],'glass' if sign>0 else 'bark' if (j+k)%5 else 'copper')
 for j in range(7):
  t=j/6;beam('glazing-purlin',(hx+sign*3.04*(1-t),3.1+(top-3.1)*t,back),(hx+sign*3.04*(1-t),3.1+(top-3.1)*t,front),.045,'copper')
beam('roof-ridge',(hx,top,back-.15),(hx,top,front+.2),.13,'copper')
for z in [front,back]:
 # Radial quad ring leaves a real circular opening, not glass pasted on a wall.
 tri=[(hx-2.9,3.25),(hx+2.9,3.25),(hx,top)];center=(hx,4.15)
 angles=sorted([i*math.tau/48 for i in range(48)]+[(math.atan2(y-center[1],x-center[0])+math.tau)%math.tau for x,y in tri])
 def cross(a,b):return a[0]*b[1]-a[1]*b[0]
 ends=[];ins=[]
 for a in angles:
  d=(math.cos(a),math.sin(a));hits=[]
  for j in range(3):
   aa=tri[j];bb=tri[(j+1)%3];e=(bb[0]-aa[0],bb[1]-aa[1]);q=(aa[0]-center[0],aa[1]-center[1]);den=cross(d,e)
   if abs(den)<1e-8:continue
   t=cross(q,e)/den;u=cross(q,d)/den
   if t>0 and -.0001<=u<=1.0001:hits.append(t)
  t=min(hits);ends.append((center[0]+d[0]*t,center[1]+d[1]*t,z));ins.append((center[0]+d[0]*.44,center[1]+d[1]*.44,z))
 n=len(angles);mesh('loft-gable-opening',ends+ins,[(j,(j+1)%n,(j+1)%n+n,j+n) for j in range(n)],'bark')
 torus('loft-rose-frame',(hx,4.15,z+.04),.45,.07,'copper')
 # Pane transparently exposes the actual loft room; no emissive solid disc.
 o=cone('loft-rose-glass',(hx,4.15,z+.05),.39,.39,.015,'glassHoney',24);o.rotation_euler.x=math.pi/2
# Furnished kitchen and conservatory, preserve 1m central aisle.
category='house_interior'
box('kitchen-counter',(-3.45,1.23,-.15),(1.0,.9,1.5),'oak',.04)
box('kitchen-top',(-3.45,1.72,-.15),(1.08,.10,1.55),'tile',.03)
box('stove',(-3.45,1.2,-1.35),(.78,.85,.72),'iron',.06)
box('stove-fire',(-3.45,1.15,-.97),(.38,.25,.02),'amber')
beam('stove-flue',(-3.45,1.6,-1.35),(-3.45,4.95,-1.35),.10,'iron')
box('chimney',(-3.45,5,-1.35),(.48,.85,.48),'rockLight',.03)
for k in range(5):box('brick',(-3.45,4.7+k*.15,-1.35),(.53,.025,.53),'copper')
for z in [-2.8,-1.5,-.2]:
 box('planting-table',(.85,1.15,z),(.8,.12,.9),'oak',.025)
 for dx in [-.28,.28]:beam('table-leg',(.85+dx,.78,z),(.85+dx,1.15,z),.035,'bark')
 for k in range(3):
  zz=z-.28+k*.28;cone('terracotta-pot',(.85,1.35,zz),.12,.17,.24,'copper',10)
  for j in range(5):
   a=j*1.26;mesh('herb-leaf',[(.85,1.44,zz),(.85+math.cos(a)*.25,1.65,zz+math.sin(a)*.25),(.85+math.cos(a+.5)*.20,1.56,zz+math.sin(a+.5)*.20)],[(0,1,2)],'leafSun' if j%2 else 'leafCool')
box('bookcase',(-.2,1.65,back+.28),(1.2,1.75,.3),'bark')
for yy in [1,1.5,2.0,2.5]:
 box('book-shelf',(-.2,yy,back+.48),(1.2,.05,.38),'oak')
 for k in range(8):box('book',(-.70+k*.14,yy+.20,back+.46),(.10,.30+random.random()*.12,.20),'books' if k%3 else 'tile')
# Loft floor with real staircase opening at rear right; bed sized for existing rig.
category='house_loft'
box('loft-main',(-2.65,3.18,-1.6),(2.9,.14,4.75),'oak');box('loft-right',(1.0,3.18,-1.6),(1.4,.14,4.75),'oak')
box('loft-front',(-.8,3.18,.10),(.95,.14,1.1),'oak')
box('bed-frame',(-1.2,3.48,-2.3),(1.15,.38,2.05),'bark',.05)
box('mattress',(-1.2,3.72,-2.3),(1.12,.18,2.0),'linen',.06)
box('quilt',(-1.2,3.85,-2),(1.14,.12,1.4),'purple',.04)
box('pillow',(-1.2,3.9,-3.0),(.80,.16,.40),'whiteflower',.04)
box('study-desk',(-.25,3.94,-3.4),(1.2,.12,.5),'oak',.025)
for x in [-.7,.2]:beam('desk-leg',(x,3.25,-3.4),(x,3.9,-3.4),.04,'copper')
# Stairs run beside route, each tread matches nav sample elevation.
category='house_stairs'
for i in range(14):
 t=i/13;z=-.6-t*2.9;yy=.78+t*2.47
 box('loft-stair',(-.8,yy-.09,z),(.9,.18,.27),'oak',.018)
beam('loft-rail',(-.30,1.6,-.6),(-.30,4.07,-3.5),.05,'copper')
for i in range(14):
 t=i/13;z=-1.25-t*2.65;yy=.78-t*2.45
 box('cellar-stair',(-3.55,yy-.09,z),(.86,.18,.26),'rockLight',.018)
# Front porch, path and low front entrance with no opaque door blocking the nav.
category='house_shell'
box('porch',(-1.2,.69,1.15),(6,.18,1.1),'oak',.03)
for i in range(3):box('porch-tread',(-1.2,.64-i*.09,1.7+i*.20),(1.2,.18,.23),'rockLight',.02)
for x in [-3.8,1.4]:
 beam('porch-post',(x,.78,1.55),(x,1.65,1.55),.06,'oak');lamp(x,1.8,1.55)
# Cellar and connected workshop are hollow rectangular shells, open route down stairs.
category='cellar_shell'
for x in [-4.1,1.7]:box('cellar-side',(x,-.5,-1.7),(.18,2.45,4.75),'undercroftStone',.04)
box('cellar-rear',(-1.2,-.5,-4.1),(5.8,2.45,.18),'undercroftStone',.04)
box('cellar-floor',(-1.2,-1.76,-1.7),(5.8,.18,4.75),'rockLight',.04)
# Front wall has service opening to external catwalk at x=-1.2.
for x in [-3.1,.7]:box('cellar-front-pier',(x,-.5,.65),(1.9,2.45,.18),'undercroftStone',.04)
category='cellar_interior'
for x in [-2.6,0]:
 for yy in [-1.35,-.75,-.15]:
  box('storage-shelf',(x,yy,-3.75),(1.2,.08,.5),'oak')
  for k in range(4):cone('storage-jar',(x-.45+k*.3,yy+.18,-3.75),.09,.13,.26,'copper' if k%2 else 'tile',8)
box('repair-bench',(.65,-.95,-.2),(1.4,.13,.7),'oak',.025)
for x in [.1,1.2]:beam('repair-leg',(x,-1.7,-.2),(x,-.95,-.2),.06,'iron')
box('tool-chest',(-2.8,-1.38,-.3),(1.1,.6,.65),'oak',.04)
category='service_bridge'
# Downhill bridge from cellar mouth toward cyan engine gallery, both endpoints real.
for i in range(19):
 t=i/18;z=.9+t*2.0;yy=-1.67-t*1.25;box('workshop-step',(-1.2,yy-.1,z),(1,.18,.18),'oak')
for x in [-1.8,-.6]:beam('service-rail',(x,-.9,.9),(x,-2.15,2.9),.055,'copper')
box('engine-gallery',(-.35,-3.02,3),(3.1,.2,1.3),'iron',.04)
box('engine-workbench',(.6,-2.32,2.7),(1.2,.12,.5),'oak')
for x in [-1.8,1.2]:beam('gallery-support',(x,-3.1,3),(x*.4,-5,1),.09,'copper')
# Dock shed, reachable threshold and contents. Open front exposes true workspace.
category='dock_shell'
box('dock-deck',(6.1,.72,2.1),(1.65,.16,2.2),'oak')
for x in [5.4,6.8]:beam('dock-post',(x,.8,1.2),(x,2.4,1.2),.07,'oak')
box('shed-back',(6.1,1.6,1),(1.6,1.7,.10),'bark')
for sign in [-1,1]:mesh('shed-roof',[(6.1,.0+2.9,.9),(6.1+sign*.95,2.2,.9),(6.1+sign*.95,2.2,3.2),(6.1,2.9,3.2)],[(0,1,2,3)],'copper')
box('tackle-bench',(6.1,1.3,1.35),(1.2,.10,.5),'oak');box('tackle-box',(6.3,1.55,1.35),(.40,.35,.3),'tile',.03)
# Stable production metadata IDs survive material batching via companion manifest.
rooms={'foyer':{'floor':.78,'bounds':[-4.1,1.7,-4.1,.65]},'loft':{'floor':3.25,'bounds':[-4.1,1.7,-4.1,.65]},'cellar':{'floor':-1.67,'bounds':[-4.1,1.7,-4.1,.65]},'workshop':{'floor':-2.92,'bounds':[-1.9,1.3,2.4,3.6]},'dock':{'floor':.80,'bounds':[5.3,6.9,1,3.2]}}
layout=json.load(open(os.path.join(os.path.dirname(__file__),'..','home-layout.json')))
category='navigation'
for node,point in layout['nodes'].items():
 obj=bpy.data.objects.new('home-nav-'+node,None);obj.location=P(point);obj['stable_id']='home:'+node;coll(category).objects.link(obj)
anchors.update({'door':(-1.2,.78,.65),'kitchen':(-2.6,.78,-.5),'conservatory':(-.25,.78,-2),'bed':(-2.3,3.25,-2.0),'cellar':(-1.2,-1.67,-2),'workshop':(-.35,-2.92,3),'dock':(6.1,.8,2.5)})
# Organic strata are not evenly alternating light/dark cliff rings.
for obj in collections['terrain'].objects:
 if obj.name.startswith('cliff-layer'):
  obj.data.materials.clear();obj.data.materials.append(M['rock'])
# Remove obsolete glass-pane light emissions: lighting comes from shared real lights.
M['glassHoney'].node_tree.nodes.get('Principled BSDF').inputs['Emission Strength'].default_value=.03

# Original premium exemplar library, authored into this same editable scene.
exec(compile(open(os.path.join(os.path.dirname(__file__),'studio-assets.py')).read(),'studio-assets.py','exec'),globals())

# Consistent face-projected paint UVs on authored meshes, including direct mesh primitives.
for c in collections.values():
 for o in c.objects:
  if o.type!='MESH':continue
  d=o.data;uv=d.uv_layers.active or d.uv_layers.new(name='Original paint UV')
  for face in d.polygons:
   axis=max(range(3),key=lambda j:abs(face.normal[j]));axes=[j for j in range(3) if j!=axis]
   for k in face.loop_indices:
    v=d.vertices[d.loops[k].vertex_index].co;uv.data[k].uv=(v[axes[0]]*.5,v[axes[1]]*.5)
# Save ORIGINAL editable source before export batching.
scene=bpy.context.scene;scene.world.use_nodes=True;scene.world.node_tree.nodes.get('Background').inputs['Color'].default_value=(.008,.015,.045,1);scene.world.node_tree.nodes.get('Background').inputs['Strength'].default_value=.4
bpy.ops.object.camera_add(location=(9,-30,20));camera=bpy.context.object;camera.rotation_euler=(Vector((0,0,-1.2))-camera.location).to_track_quat('-Z','Y').to_euler();camera.data.type='ORTHO';camera.data.ortho_scale=22;scene.camera=camera
for p,color,power,size in [((-7,-12,15),(1,.67,.32),700,10),((5,6,10),(.22,.43,1),1200,9),((-3,-12,-2),(.45,.58,1),650,8)]:
 bpy.ops.object.light_add(type='AREA',location=p);o=bpy.context.object;o.data.color=color;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
for p,c in [((-.5,2,1.1),(1,.38,.05)),((0,-4.8,.8),(.05,.6,1)),((-5,2,.1),(1,.45,.08)),((0,2.3,-1.8),(1,.45,.09)),((6,2,-.4),(1,.45,.08)),((-3,-1.8,4),(1,.45,.08))]:
 bpy.ops.object.light_add(type='POINT',location=P(p));bpy.context.object.data.energy=180;bpy.context.object.data.color=c;bpy.context.object.data.shadow_soft_size=1
scene.render.engine='BLENDER_EEVEE';scene.render.resolution_x=768;scene.render.resolution_y=768;scene.render.resolution_percentage=100;scene.render.image_settings.file_format='PNG';scene.render.filepath=os.path.join(out,'reference-island-blender.png');scene.view_settings.view_transform='AgX'
# Blender 5.2 compositor node tree is scene.compositing_node_group.
try:
 scene.use_nodes=True;nodes=scene.node_tree.nodes;nodes.clear();rl=nodes.new('CompositorNodeRLayers');gl=nodes.new('CompositorNodeGlare');gl.glare_type='FOG_GLOW';gl.threshold=1.5;gl.quality='HIGH';output=nodes.new('CompositorNodeComposite');scene.node_tree.links.new(rl.outputs['Image'],gl.inputs['Image']);scene.node_tree.links.new(gl.outputs['Image'],output.inputs['Image'])
except (AttributeError,TypeError):
 group=bpy.data.node_groups.new('Oaken original optical bloom','CompositorNodeTree');group.interface.new_socket(name='Image',in_out='OUTPUT',socket_type='NodeSocketColor');scene.compositing_node_group=group
 rl=group.nodes.new('CompositorNodeRLayers');gl=group.nodes.new('CompositorNodeGlare');gl.inputs['Type'].default_value='Fog Glow'
 if 'Threshold' in gl.inputs:gl.inputs['Threshold'].default_value=1.1
 output=group.nodes.new('NodeGroupOutput');group.links.new(rl.outputs['Image'],gl.inputs['Image']);group.links.new(gl.outputs['Image'],output.inputs['Image'])
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,'reference-island.blend'));bpy.ops.render.render(write_still=True)
# Separate reusable garment from the same authoritative source.
bpy.ops.object.select_all(action='DESELECT')
cloth_groups={}
for o in cloth_objects:
 o.hide_render=False
 cloth_groups.setdefault(o.data.materials[0].name,[]).append(o)
cloth_objects=[]
for material,objects in cloth_groups.items():
 bpy.ops.object.select_all(action='DESELECT')
 for o in objects:o.select_set(True)
 bpy.context.view_layer.objects.active=objects[0];bpy.ops.object.join();objects[0].name='TravelCoat__'+material;cloth_objects.append(objects[0])
bpy.ops.object.select_all(action='DESELECT')
for o in cloth_objects:o.select_set(True)
bpy.ops.export_scene.gltf(filepath=os.path.join(out,'traveler-coat.glb'),use_selection=True,export_format='GLB',export_yup=True,export_materials='EXPORT',export_cameras=False,export_lights=False)
for o in cloth_objects:o.hide_render=True;o.select_set(False)
# Batch each collection/material, retain animation/LOD categories and named anchors.
for name,c in collections.items():
 groups={}
 for o in list(c.objects):
  if o.hide_render:continue
  if o.type=='MESH':groups.setdefault(o.data.materials[0].name,[]).append(o)
 for m,objects in groups.items():
  bpy.ops.object.select_all(action='DESELECT')
  for o in objects:o.select_set(True)
  bpy.context.view_layer.objects.active=objects[0];bpy.ops.object.join();objects[0].name=name+'__'+m;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
bpy.ops.object.select_all(action='DESELECT')
for c in collections.values():
 for o in c.objects:
  if not o.hide_render:o.select_set(True)
bpy.ops.export_scene.gltf(filepath=os.path.join(out,'reference-island.glb'),use_selection=True,export_format='GLB',export_yup=True,export_materials='EXPORT',export_cameras=False,export_lights=False)
manifest={'version':17,'rooms':rooms,'navigation':layout,'originalAuthor':'Alder / Oaken Path','license':'Original project artwork; private repository','referenceSHA256':'59afae70e2e20c410567923cfe2924e520a8f36bc5c365063020aa060986f655','units':'metres','sourceAxis':'Blender Z up; glTF Y up','anchors':anchors,'surface':'0.48 + 0.08*sin(x*0.7) + 0.045*cos(z*1.3)','bounds':[8.5,5.5],'collections':list(collections),'files':{}}
for name in ['reference-island.blend','reference-island.glb','reference-island-blender.png','traveler-coat.glb']:
 p=os.path.join(out,name);manifest['files'][name]={'bytes':os.path.getsize(p),'sha256':hashlib.sha256(open(p,'rb').read()).hexdigest()}
json.dump(manifest,open(os.path.join(out,'reference-island.json'),'w'),indent=2)
