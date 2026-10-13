"""Blender-led living-world art pass. Open existing editable source; deterministic original art.
Run blender --background --python refine-living-world.py -- PROJECT_ROOT.
Preserves room/nav anchors; saves editable source BEFORE batching the runtime GLB.
"""
import bpy,math,random,sys,pathlib,json,hashlib
from mathutils import Vector
root=pathlib.Path(sys.argv[sys.argv.index('--')+1]);out=root/'outputs/assets/reference'
bpy.ops.wm.open_mainfile(filepath=str(out/'reference-island.blend'));random.seed(131031)
M={m.name:m for m in bpy.data.materials};collections={c.name:c for c in bpy.data.collections}
# Reuse established metre-space construction helpers, never rebuild existing island.
s=(root/'outputs/authoring/build-reference-island.py').read_text();s=s[s.index('collections={}'):s.index('N=64;rings=')].replace('collections={}','');exec(s)
def erase(test):
 for o in list(bpy.data.objects):
  if o.type=='MESH' and test(o):bpy.data.objects.remove(o,do_unlink=True)
# The old roof began at3.1m. Replace its entire geometry with structural ground-reaching A.
erase(lambda o:any(c.name in ['house_roof','house_glass'] for c in o.users_collection) or o.name.startswith(('AFrame-','Living-wind-','Living-route-','Cellar-','entry-stone-pier','front-header','rear-wall','side-dado','house-column','side-header','sealed-service-hatch','sealed-hatch-brace')))
hx=-1.2;lo=.65;peak=7.25;half=3.65;front=.65;back=-4.1
category='house_roof'
for sign in [-1,1]:
 for j in range(16):
  t0=j/16;t1=(j+1)/16
  for k in range(14):
   z0=back+(front-back)*k/14;z1=z0+(front-back)/14-.012
   a=(hx+sign*half*(1-t0),lo+(peak-lo)*t0,z0);b=(hx+sign*half*(1-t1),lo+(peak-lo)*t1,z0)
   mesh('AFrame-glazing' if sign>0 else 'AFrame-handcut-shingle',[a,b,(b[0],b[1],z1),(a[0],a[1],z1)],[(0,1,2,3)],'glass' if sign>0 else 'bark')
 for k in range(15):
  z=back+(front-back)*k/14;beam('AFrame-principal-rafter',(hx+sign*half,lo,z),(hx,peak,z),.052 if k%3 else .085,'oak',10)
 for j in range(9):
  t=j/8;beam('AFrame-glazing-purlin',(hx+sign*half*(1-t),lo+(peak-lo)*t,back),(hx+sign*half*(1-t),lo+(peak-lo)*t,front),.032,'copper')
beam('AFrame-ridge',(hx,peak,back-.15),(hx,peak,front+.18),.10,'copper',12)
category='house_shell'
for z in [front,back]:
 # Two triangular wings leave the existing door/foyer aisle physically open.
 mesh('AFrame-gable-wing-left',[(hx-half,lo,z),(hx-.65,lo,z),(hx-.65,peak-(peak-lo)*.65/half,z)],[(0,1,2)],'glassHoney')
 mesh('AFrame-gable-wing-right',[(hx+.65,lo,z),(hx+half,lo,z),(hx+.65,peak-(peak-lo)*.65/half,z)],[(0,1,2)],'glassHoney')
 # Glazed central upper triangle gives a warm visible loft without a solid wall.
 category='house_glass';mesh('AFrame-upper-gable',[(hx-.65,3.15,z),(hx+.65,3.15,z),(hx+.65,peak-(peak-lo)*.65/half,z),(hx,peak,z),(hx-.65,peak-(peak-lo)*.65/half,z)],[(0,1,2,3,4)],'glassHoney');category='house_shell'
 for sign in [-1,1]:beam('AFrame-door-post',(hx+sign*.65,.78,z),(hx+sign*.65,3.15,z),.075,'oak')
 beam('AFrame-door-lintel',(hx-.65,3.15,z),(hx+.65,3.15,z),.08,'oak')
# Timber transoms frame genuine glazed gable wings; no opaque rectangle on the facade.
category='house_shell'
for z in [front,back]:
 for sign in [-1,1]:
  beam('AFrame-gable-edge',(hx+sign*half,lo,z),(hx,peak,z),.075,'oak')
  for yy in [1.0,2.0,3.1,4.4]:
   edge=half*(peak-yy)/(peak-lo)
   if edge>.65:beam('AFrame-gable-transom',(hx+sign*.65,yy,z+.025),(hx+sign*edge,yy,z+.025),.04,'copper')
# Existing loft flooring previously protruded through the new slope. Trim it to real clearance.
for o in bpy.data.objects:
 if o.type=='MESH' and o.name.startswith(('loft-main','loft-right','loft-front')):
  inv=o.matrix_world.inverted()
  for v in o.data.vertices:
   q=o.matrix_world@v.co;limit=half*(peak-q.z)/(peak-lo)-.08;q.x=max(hx-limit,min(hx+limit,q.x));v.co=inv@q
# Expand individual leaf area about each leaf's center, preserving branch attachments.
for o in bpy.data.objects:
 if o.type=='MESH' and o.name.startswith('LanternOak-leaf') and not o.get('living_leaf_polish'):
  center=sum((v.co for v in o.data.vertices),Vector())/len(o.data.vertices)
  for v in o.data.vertices:v.co=center+(v.co-center)*1.32
  o['living_leaf_polish']=True
# Clear the original stove from the actual cellar entry; same kitchen task, forward alcove.
for o in bpy.data.objects:
 if o.type!='MESH' or o.get('cellar_clearance_polish'):continue
 if o.name.startswith(('stove','chimney')) or (o.name.startswith('brick') and abs(o.location.x+3.45)<.6):o.location.y-=.9;o['cellar_clearance_polish']=True
 elif o.name.startswith(('kitchen-counter','kitchen-top')):o.location.y-=.4;o.dimensions.y=.85 if o.name.startswith('kitchen-top') else .8;o['cellar_clearance_polish']=True
# Readable cellar stairwell: physical open floor slot already exists; add edge/handrails.
category='house_stairs'
for x in [-4.02,-3.08]:
 beam('Cellar-stair-rail',(x,1.45,-1.25),(x,-1.0,-3.9),.035,'copper')
 for i in range(5):
  t=i/4;z=-1.25-t*2.65;y=.78-t*2.45;beam('Cellar-baluster',(x,y,z),(x,y+.65,z),.025,'oak')
category='house_glass'
# Removable undercroft inspection window reveals the existing real staircase from outside.
# No extra door or disconnected navigation is invented.
for o in list(bpy.data.objects):
 if o.name.startswith('cellar-side') and o.location.x<-3:
  bpy.data.objects.remove(o,do_unlink=True)
category='cellar_shell'
for z in [-4.0,-1.2,.6]:beam('Cellar-exposed-stone-rib',(-4.1,-1.7,z),(-4.1,.65,z),.11,'undercroftStone')
# Replace wall-bound concrete branches with weathered stepping stones along actual legal routes.
erase(lambda o:o.name.startswith('cobbled-path'))
category='paths'
for a,b in [((-4.1,3.1),(-1.2,2.2)),((-1.2,2.2),(-1.2,1.7)),((-1.2,2.2),(2.5,3.3)),((2.5,3.3),(6.1,3.5)),((6.1,3.5),(6.1,2.5))]:
 n=max(2,int(math.dist(a,b)*2.5))
 for i in range(n+1):
  t=i/n;x=a[0]*(1-t)+b[0]*t;z=a[1]*(1-t)+b[1]*t
  for side in [-1,1]:
   o=orb('Living-route-stepping-stone',(x+side*.18+random.uniform(-.035,.035),height(x,z)+.02,z),(.21,.055,.19),'path',2);o.rotation_euler.z=random.uniform(-.2,.2)
# Denser bent grass in organic islands, excluding rooms/water and intentional walk routes.
category='vegetation'
vs=[];fs=[]
for i in range(2400):
 x=random.uniform(-8,8);z=random.uniform(-4.8,4.8)
 if (x/8.1)**2+(z/5.1)**2>.96 or (-4.85<x<2.45 and -4.3<z<1.65) or ((x-3.5)/2.2)**2+((z-1.65)/1.65)**2<1:continue
 if abs(z-3.2)<.4 or math.hypot(x+4.1,z-3.1)<1:continue
 y=height(x,z)
 for k in range(5):
  a=random.random()*math.tau;l=random.uniform(.09,.28);w=random.uniform(.018,.035);lean=random.uniform(.025,.10);cx=x+random.uniform(-.10,.10);cz=z+random.uniform(-.10,.10);n=len(vs)
  vs.extend([(cx-math.cos(a)*w,y,cz-math.sin(a)*w),(cx+math.cos(a)*w,y,cz+math.sin(a)*w),(cx+lean,y+l*.6,cz+lean*.4),(cx+lean*1.7,y+l,cz+lean*.8)]);fs.extend([(n,n+1,n+2),(n,n+2,n+3)])
mesh('Living-wind-meadow',vs,fs,'leafSun')
# Smooth existing needles/rocks selectively; preserve carved roof and cliff strata.
for o in bpy.data.objects:
 if o.type=='MESH' and o.name.startswith(('pine-needle-spray','shore-pebble','LanternOak','ivy','cliff-ivy')):
  for p in o.data.polygons:p.use_smooth=True
# Original baked PBR detail: glTF carries real painted albedo and tangent normal maps.
for name in ['bark','oak','rock','rockLight','undercroftStone','grass','path','soil','copper','leaf','leafDeep','leafGold','leafSun','leafCool','leafTip']:
 if name not in M:continue
 m=M[name];nodes=m.node_tree.nodes;links=m.node_tree.links;p=nodes.get('Principled BSDF');base=m.diffuse_color[:3];size=256;heights=[];pixels=[]
 for yy in range(size):
  for xx in range(size):
   u=xx/size;v=yy/size
   n=.50+.19*math.sin(u*math.tau*7+math.sin(v*math.tau*3))+.12*math.cos(v*math.tau*11+u*13)+.06*math.sin(xx*1.7+yy*2.3)
   if name in ['bark','oak']:n=.48+.20*math.sin(u*math.tau*17+math.sin(v*math.tau*2)*1.6)+.08*math.sin(u*math.tau*43+v*9)
   heights.append(n);f=.72+n*.50
   pixels.extend([min(1,c*f) for c in base]+[1])
 image=bpy.data.images.new('LivingArt '+name+' original paint',width=size,height=size,alpha=True);image.pixels=pixels;image.pack();tex=nodes.new('ShaderNodeTexImage');tex.image=image;tex.interpolation='Linear';links.new(tex.outputs['Color'],p.inputs['Base Color'])
 normal=[]
 for yy in range(size):
  for xx in range(size):
   dx=heights[yy*size+(xx+1)%size]-heights[yy*size+(xx-1)%size];dy=heights[((yy+1)%size)*size+xx]-heights[((yy-1)%size)*size+xx];v=Vector((-dx*.6,-dy*.6,1)).normalized();normal.extend([(v.x+1)/2,(v.y+1)/2,(v.z+1)/2,1])
 ni=bpy.data.images.new('LivingArt '+name+' normal',width=size,height=size,alpha=True);ni.colorspace_settings.name='Non-Color';ni.pixels=normal;ni.pack();nt=nodes.new('ShaderNodeTexImage');nt.image=ni;nm=nodes.new('ShaderNodeNormalMap');nm.inputs['Strength'].default_value=.5;links.new(nt.outputs['Color'],nm.inputs['Color']);links.new(nm.outputs['Normal'],p.inputs['Normal']);p.inputs['Roughness'].default_value=.85 if name!='copper' else .38
# Box projection UVs on previously untextured construction pieces.
for o in bpy.data.objects:
 if o.type!='MESH' or not o.data.materials or o.data.materials[0].name not in ['bark','oak','rock','rockLight','undercroftStone','grass','path','soil','copper','leaf','leafDeep','leafGold','leafSun','leafCool','leafTip']:continue
 uv=o.data.uv_layers.active or o.data.uv_layers.new(name='Living original metre UV')
 for f in o.data.polygons:
  normal=f.normal;axis=max(range(3),key=lambda k:abs(normal[k]));axes=[k for k in range(3) if k!=axis]
  for k in f.loop_indices:
   v=o.matrix_world@o.data.vertices[o.data.loops[k].vertex_index].co;uv.data[k].uv=(v[axes[0]]*.65,v[axes[1]]*.65)
# Calibrated lantern and porch-contact rig; same positions/material calibration in Three.js.
for o in list(bpy.data.objects):
 if o.type=='LIGHT' and o.data.type in ['POINT','SPOT']:bpy.data.objects.remove(o,do_unlink=True)
for i,p in enumerate([[-1,2,.7],[0,2.3,-1.8],[-1.2,4.6,-2],[-5.9,2.75,.1],[-4.7,3.2,1],[-3.9,2.8,-.2],[6,2,-.4],[-3,-1.8,4],[0,-4.8,1.45]]):
 bpy.ops.object.light_add(type='POINT',location=P(p));o=bpy.context.object;o.name='Living lantern rig '+str(i);o.data.color=(.08,.7,1) if i==8 else (1,.58,.24);o.data.energy=110 if i!=8 else 160;o.data.shadow_soft_size=.35
bpy.ops.object.light_add(type='SPOT',location=P([-1.2,2.8,.95]));o=bpy.context.object;o.name='Porch contact light';o.rotation_euler=(Vector(P([-1.2,.4,2.8]))-o.location).to_track_quat('-Z','Y').to_euler();o.data.energy=90;o.data.color=(1,.58,.24);o.data.spot_size=math.pi*2/3;o.data.spot_blend=.8
for name,c,e,rough,alpha in [('glassHoney',(.7,.45,.18),(1,.407,.084),.22,.26),('glass',(.386,.558,.497),(.434,.216,.041),.16,.24)]:
 m=bpy.data.materials.get(name);p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Emission Color'].default_value=(*e,1);p.inputs['Emission Strength'].default_value=.16 if name=='glassHoney' else .12;p.inputs['Roughness'].default_value=rough;p.inputs['Alpha'].default_value=alpha
m=bpy.data.materials['water'].node_tree.nodes.get('Principled BSDF');m.inputs['Roughness'].default_value=.12;m.inputs['Metallic'].default_value=.08

# Source is retained editable, before runtime material batching.
scene=bpy.context.scene;scene.render.resolution_x=960;scene.render.resolution_y=960;scene.render.resolution_percentage=100;scene.render.filepath=str(out/'living-world-blender-final.png');scene.view_settings.view_transform='AgX';scene.render.engine='BLENDER_EEVEE'
bpy.ops.wm.save_as_mainfile(filepath=str(out/'reference-island.blend'))
bpy.ops.render.render(write_still=True)
for name,c in collections.items():
 groups={}
 for o in list(c.objects):
  if o.type=='MESH' and not o.hide_render:groups.setdefault(o.data.materials[0].name,[]).append(o)
 for material,objects in groups.items():
  bpy.ops.object.select_all(action='DESELECT')
  for o in objects:o.select_set(True)
  bpy.context.view_layer.objects.active=objects[0];bpy.ops.object.join();objects[0].name=name+'__'+material;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
bpy.ops.object.select_all(action='DESELECT')
for c in collections.values():
 for o in c.objects:
  if o.type=='MESH' and not o.hide_render:o.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(out/'reference-island.glb'),use_selection=True,export_format='GLB',export_yup=True,export_materials='EXPORT',export_cameras=False,export_lights=False)
p=out/'reference-island.json';manifest=json.loads(p.read_text());manifest['version']=18;manifest['files'].pop('reference-island-blender.png',None);manifest['livingArtLookdev']='living-world-blender-final.png (private local render)';manifest['navigation']=json.loads((root/'outputs/home-layout.json').read_text());manifest['livingArt']={'aFrame':{'eaves':lo,'ridge':peak,'halfWidth':half},'textures':'original baked256px albedo+normal','cellar':'existing nav stairs, open side inspection','path':'actual camp/porch/pond/dock routes'}
for name in ['reference-island.blend','reference-island.glb']:
 p=out/name;manifest['files'][name]={'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()}
(out/'reference-island.json').write_text(json.dumps(manifest,indent=2));print('LIVING ART EXPORT COMPLETE')
