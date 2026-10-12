"""Original studio exemplar library. Executed inside authoritative island authoring.
Metre-space Y up; P() converts to Blender. No third-party geometry/textures.
Swept profiles, hand-shaped leaf/stone/glass/cloth topology; editable source objects.
"""
import math,random
from mathutils import Vector
rng=random.Random(131026)
def erase(prefixes,collection=None):
 for o in list(bpy.data.objects):
  if o.type=='MESH' and o.name.startswith(prefixes) and (collection is None or o in collections[collection].objects[:]):bpy.data.objects.remove(o,do_unlink=True)
def sweep(name,points,radii,material,sides=12):
 vs=[];faces=[]
 for j,p in enumerate(points):
  tangent=Vector(points[min(j+1,len(points)-1)])-Vector(points[max(0,j-1)]);tangent.normalize();u=tangent.cross(Vector((0,0,1)))
  if u.length<.01:u=tangent.cross(Vector((1,0,0)))
  u.normalize();v=tangent.cross(u).normalized()
  for k in range(sides):
   a=math.tau*k/sides;rr=radii[j]*(1+.085*math.sin(k*3+j*.45));q=Vector(p)+(u*math.cos(a)+v*math.sin(a))*rr;vs.append(tuple(q))
 for j in range(len(points)-1):
  for k in range(sides):a=j*sides+k;b=j*sides+(k+1)%sides;faces.append((a,b,b+sides,a+sides))
 faces.extend([tuple(range(sides-1,-1,-1)),tuple((len(points)-1)*sides+k for k in range(sides))]);o=mesh(name,vs,faces,material)
 for f in o.data.polygons:f.use_smooth=True
 o['asset_family']='studio-exemplars';o['scale_metres']=True;return o

def leaf(name,at,az,length,width,material,tilt=0):
 # Curved almond with a visible ridge; never a camera-facing foliage texture.
 x,y,z=at;v=[]
 for u,side,ridge in [(0,0,0),(.26,-1,.015),(.66,-.8,.018),(1,0,0),(.66,.8,.018),(.26,1,.015),(.48,0,.055)]:
  d=(u-.15)*length;e=side*width;v.append((x+math.cos(az)*d-math.sin(az)*e,y+ridge+math.sin(u*math.pi)*length*.12+d*tilt,z+math.sin(az)*d+math.cos(az)*e))
 return mesh(name,v,[(k,(k+1)%6,6) for k in range(6)],material)

# OAK: sinuous continuous trunk and grafted branch hierarchy, buttressed roots.
category='vegetation'
erase(('crafted-oak-leaves','tree-fine-branch','tree-branch','oak-root-buttress','oak-bark-ridge'))
for o in list(collections['vegetation'].objects):
 if o.name.startswith('tree-trunk') and abs(o.location.x+5)<.01:bpy.data.objects.remove(o,do_unlink=True)
trunk=[]
for j in range(25):
 t=j/24;trunk.append((-5+.22*math.sin(t*4)-t*.13,.5+t*3.65,.1+.18*math.sin(t*5)))
sweep('LanternOak-trunk',trunk,[.54*(1-j/29)**1.25+.035 for j in range(25)],'bark',18)
for i in range(10):
 a=i*math.tau/10+.13;r=1.0+(i%3)*.13;points=[]
 for j in range(9):
  t=j/8;points.append((-5+math.cos(a)*r*t,.88*(1-t)+height(-5+math.cos(a)*r*t,.1+math.sin(a)*r*t),.1+math.sin(a)*r*t))
 sweep('LanternOak-root',points,[.18*(1-j/9)+.02 for j in range(9)],'bark',9)
for i in range(16):
 a=i*2.39996;r=1.4+(i%4)*.30;end=(-5+math.cos(a)*r,3.85+(.6 if i%3==0 else 0)+rng.uniform(-.20,.35),.1+math.sin(a)*r*.82);start=trunk[10+i%8];pts=[]
 for j in range(13):
  t=j/12;pts.append(tuple(start[k]*(1-t)+end[k]*t+(math.sin(t*math.pi)*(.24 if k==1 else math.sin(a+k)*.17)) for k in range(3)))
 sweep('LanternOak-bough',pts,[.18*(1-j/13)**1.2+.01 for j in range(13)],'bark',10)
 for twig in range(4):
  aa=a+(twig-1.5)*.43;tip=(end[0]+math.cos(aa)*.55,end[1]+.08+twig*.07,end[2]+math.sin(aa)*.45)
  sweep('LanternOak-twig',[pts[8],end,tip],[.065,.04,.006],'oak',7)
  for k in range(26):
   q=rng.random()*math.tau;rr=rng.random()**.5*.58;at=(tip[0]+math.cos(q)*rr,tip[1]+rng.uniform(-.22,.25),tip[2]+math.sin(q)*rr*.8)
   leaf('LanternOak-leaf',at,q,rng.uniform(.17,.30),rng.uniform(.045,.07),['leaf','leafGold','leafSun','leafCool'][(i+k)%4],rng.uniform(-.3,.3))
# Finely swept bark flutes create real shaded channels at close inspection.
for k in range(18):
 a=k*math.tau/18;pts=[]
 for j in range(18):
  t=j/17;r=.54*(1-t*.83)**1.25+.035;cx,yy,cz=trunk[min(24,int(t*24))];pts.append((cx+math.cos(a+t*.4)*r,yy,cz+math.sin(a+t*.4)*r))
 sweep('LanternOak-bark-flute',pts,[.022]*18,'oak',5)
# Branch-supported chains (lanterns already have real world positions).
for a,b in [((-5.9,3.8,.1),(-5.9,2.75,.1)),((-4.7,4.1,1),(-4.7,3.2,1)),((-3.9,3.6,-.2),(-3.9,2.8,-.2))]:sweep('LanternOak-lamp-chain',[a,b],[.018,.018],'iron',6)

# CLIFF: coherent sinuous strata instead of repeated large icospheres.
category='terrain'
erase(('cliff-layer','split-shale','layered-cliff-slab','cliff-cap-ledge','broad-cliff-buttress','rooted-basalt-buttress','fractured-cliff-scale'), 'terrain')
vs=[];faces=[];N=112;R=30
for j in range(R+1):
 t=j/R;yy=.35-t*5.7;radius=(1-t*.93)**.62
 for i in range(N):
  a=i*math.tau/N;rr=radius*(1+.025*math.sin(a*5)+.035*math.sin(a*11+t*4)+.018*math.cos(t*70+a*2));x=8.45*rr*math.cos(a);z=5.45*rr*math.sin(a);y=yy+.12*math.sin(a*9+t*5)+.045*math.cos(t*75+a*4);vs.append((x,y,z))
for j in range(R):
 for i in range(N):
  ids=(j*N+i,j*N+(i+1)%N,(j+1)*N+(i+1)%N,(j+1)*N+i);cx=sum(vs[k][0] for k in ids)/4;cy=sum(vs[k][1] for k in ids)/4;cz=sum(vs[k][2] for k in ids)/4
  if not (-4.8<cx<2.0 and -3.6<cy<-.8 and cz>2.6):faces.append(ids)
mesh('StratifiedCliff-continuous-shell',vs,faces,'rock')
# Hand-shaped irregular ledge blocks with curved/chipped cross-sections, 3D not rock billboards.
for i in range(54):
 a=i*math.tau/54;rr=1+.02*math.sin(i*2.7);cx=8.25*rr*math.cos(a);cz=5.3*rr*math.sin(a);cy=-.2-(i%3)*.22
 verts=[]
 for j in range(4):
  for k in range(9):
   q=k*math.tau/9;rad=(.56 if j in [1,2] else .42)*(1+.14*math.sin(k*3+i));verts.append((cx+math.cos(q)*rad,cy+.18-j*.17+.055*math.sin(q*2+i),cz+math.sin(q)*rad*.64))
 fs=[]
 for j in range(3):
  for k in range(9):fs.append((j*9+k,j*9+(k+1)%9,(j+1)*9+(k+1)%9,(j+1)*9+k))
 fs.extend([tuple(range(8,-1,-1)),tuple(27+k for k in range(9))]);mesh('StratifiedCliff-chipped-ledge',verts,fs,'rockLight')
for i in range(22):
 a=i*math.tau/22;r=1+(i%3)*.03;pts=[]
 for j in range(12):
  t=j/11;pts.append((8.1*math.cos(a)*r*(1-t*.42)+.12*math.sin(t*7+i),.45-t*(2.2+(i%4)*.4),5.15*math.sin(a)*r*(1-t*.42)))
 sweep('CliffRoot-twisted',pts,[.11*(1-j/13)+.012 for j in range(12)],'bark',7)

# GREENHOUSE: scalloped, overlapping roof shingles, shaped cast mullions, plants.
category='house_roof'
erase(('hand-laid-shingle',),'house_roof')
for j in range(10):
 for k in range(12):
  u=j/10;z0=back+k*(front-back)/12;length=(front-back)/12+.035;verts=[]
  for t,zz in [(u,z0),(u+.105,z0),(u+.105,z0+length),(u,z0+length),(u-.012,z0+length*.72),(u-.025,z0+length*.5),(u-.012,z0+length*.28)]:verts.append((hx-3.07*(1-t)-.035,3.1+(top-3.1)*t+.045,zz))
  tile=mesh('ShapedShingle-scallop',verts,[tuple(range(7))],'bark' if (j+k)%7 else 'copper');sol=tile.modifiers.new('Real shingle thickness','SOLIDIFY');sol.thickness=.035;bpy.context.view_layer.objects.active=tile;bpy.ops.object.modifier_apply(modifier=sol.name)
# Curved copper corbels and rivet-like bosses stay on real framing.
for x in [-4.1,1.7]:
 for z in [back+.3,-2.4,-.8,front-.1]:
  pts=[(x,2.75,z),(x,2.9,z+.08),(x,3.10,z+.22),(x,3.13,z+.43)];sweep('Conservatory-cast-corbel',pts,[.05,.045,.035,.025],'copper',8)
category='house_glass'
# Leaded rose-window petals expose actual loft; no wall covers the pane.
for z in [front+.065,back+.065]:
 for i in range(8):
  a=i*math.tau/8;pts=[]
  for j in range(9):
   t=j/8;rr=.11+.30*math.sin(t*math.pi);aa=a+(t-.5)*.65;pts.append((hx+rr*math.cos(aa),4.15+rr*math.sin(aa),z))
  sweep('RoseWindow-lead-petal',pts,[.012]*9,'copper',5)
category='house_interior'
# Replace primitive herb lumps with actual curved leaves in original lathed ceramic pots.
erase(('herb-cluster',),'house_interior')
for z in [-3.1,-1.9,-.7]:
 for x in [.60,1.05]:
  profile=[(.10,0),(.11,.025),(.14,.18),(.16,.20),(.16,.235),(.13,.235),(.12,.19),(.09,.035)];vs=[]
  for rr,yy in profile:
   for k in range(16):a=k*math.tau/16;vs.append((x+rr*math.cos(a),1.26+yy,z+rr*math.sin(a)))
  fs=[(j*16+k,j*16+(k+1)%16,(j+1)*16+(k+1)%16,(j+1)*16+k) for j in range(len(profile)-1) for k in range(16)];mesh('CeramicHerbPot-lathed',vs,fs,'tile')
  for k in range(12):
   a=k*2.4;at=(x+math.cos(a)*.04,1.48+(k%4)*.06,z+math.sin(a)*.04);leaf('Conservatory-herb-leaf',at,a,.25,.055,'leafGold' if k%4 else 'leaf',.6)

# WORKSHOP: open real room reached by the existing service bridge.
category='workshop_shell'
box('workshop-floor',(-.8,-3.02,3.3),(3.8,.20,2.8),'oak',.025)
box('workshop-left-pier',(-2.8,-2.15,3.4),(.22,1.8,2.6),'undercroftStone',.04)
box('workshop-right-pier',(1.2,-2.15,3.4),(.22,1.8,2.6),'undercroftStone',.04)
box('workshop-ceiling',(-.8,-1.1,3.8),(4.0,.18,1.8),'bark',.025)
# Front wall has central open doorway and two genuinely glazed openings.
for x in [-2.2,.6]:
 box('workshop-sill',(x,-2.55,4.65),(.9,.12,.18),'copper',.025)
 for xx in [x-.45,x+.45]:box('window-structural-jamb',(xx,-2.08,4.65),(.10,1.0,.20),'undercroftStone',.025)
 box('workshop-window-glass',(x,-2.03,4.65),(.79,.85,.025),'glassHoney')
 for yy in [-2.45,-2.03,-1.61]:sweep('workshop-window-lead',[(x-.4,yy,4.68),(x+.4,yy,4.68)],[.014,.014],'copper',6)
category='workshop_furnishing'
box('workshop-desk',(.6,-2.18,3.25),(.75,.10,1.20),'oak',.025)
for y in [-2.1,-1.7]:box('workshop-tool-shelf',(-2.5,y,3.25),(.34,.06,1.8),'oak',.02)
for j in range(5):
 z=2.65+j*.27;sweep('workshop-vial-neck',[(-2.50,-1.65,z),(-2.50,-1.45,z)],[.045,.035],'copper',9)
for k in range(7):
 a=k*math.tau/7;sweep('clockwork-wheel-spoke',[(.5,-1.8,2.12),(.5+math.cos(a)*.28,-1.8+math.sin(a)*.28,2.12)],[.018,.018],'copper',6)
torus('workshop-clockwork-wheel',(.5,-1.8,2.12),.3,.04,'copper');lamp(-1.9,-1.6,3.5)

# CLOTH exemplar. One source in this .blend; separate glTF attached to actual pelvis.
category='asset_library';cloth_objects=[]
mat('CoatWool',(.13,.18,.16));mat('CoatBinding',(.40,.24,.13));mat('CoatStitch',(.72,.58,.31))
for sign in [-1,1]:
 vs=[];fs=[];nx=5;ny=10
 for j in range(ny+1):
  t=j/ny
  for k in range(nx+1):
   u=k/nx;x=sign*(.018+u*(.20+.035*t));y=.03-.46*t;z=.09+.08*math.sin(u*math.pi)+.045*t+.008*math.sin(t*13+u*8);vs.append((x,y,z))
 for j in range(ny):
  for k in range(nx):a=j*(nx+1)+k;fs.append((a,a+1,a+nx+2,a+nx+1))
 o=mesh('OriginalTravelCoat-tail',vs,fs,'CoatWool');sol=o.modifiers.new('Wool thickness','SOLIDIFY');sol.thickness=.008;bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier=sol.name);cloth_objects.append(o)
 for x in [.025,.22]:
  pts=[(sign*x,.03-.46*j/10,.14+.045*j/10) for j in range(11)];cloth_objects.append(sweep('OriginalTravelCoat-binding',pts,[.009]*11,'CoatBinding',5))
 for j in range(14):
  y=.01-j*.031;cloth_objects.append(sweep('OriginalTravelCoat-stitch',[(sign*.21,y,.17),(sign*.22,y-.01,.17)],[.0025,.0025],'CoatStitch',4))
for o in cloth_objects:o.hide_render=True;o['source_rights']='Original project artwork';o['attach_bone']='pelvis'
category='navigation'
