"""Original Oaken Path hero models. Blender 5.2; metres; Z-up exports glTF Y-up.
No third-party art. Run with Blender --background --python this_file -- output_dir.
"""
import bpy, math, sys, pathlib
from mathutils import Vector
OUT=pathlib.Path(sys.argv[sys.argv.index('--')+1]);OUT.mkdir(parents=True,exist_ok=True)
def reset():
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
def material(name,hex,metal=0,rough=.7,alpha=1,emission=0):
 c=tuple(int(hex[i:i+2],16)/255 for i in (0,2,4));m=bpy.data.materials.new(name);m.diffuse_color=(*c,alpha);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,alpha);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough;p.inputs['Alpha'].default_value=alpha
 if emission:p.inputs['Emission Color'].default_value=(*c,1);p.inputs['Emission Strength'].default_value=emission
 if alpha<1:m.surface_render_method='DITHERED'
 return m
def box(name,at,size,mat,bevel=.015,rot=None):
 bpy.ops.mesh.primitive_cube_add(size=1,location=at);o=bpy.context.object;o.name=name;o.dimensions=size;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if rot:o.rotation_euler=rot
 o.data.materials.append(mat)
 if bevel:
  mod=o.modifiers.new('Carved edges','BEVEL');mod.width=bevel;mod.segments=2;bpy.ops.object.modifier_apply(modifier=mod.name)
 return o
def beam(name,a,b,width,mat):
 mid=(Vector(a)+Vector(b))/2;o=box(name,mid,(width,width,(Vector(b)-Vector(a)).length),mat,.008);o.rotation_euler=(Vector(b)-Vector(a)).to_track_quat('Z','Y').to_euler();return o
def poly(name,vertices,faces,mat):
 m=bpy.data.meshes.new(name);m.from_pydata(vertices,[],faces);m.update();o=bpy.data.objects.new(name,m);bpy.context.collection.objects.link(o);o.data.materials.append(mat);return o
def socket(name,at):
 o=bpy.data.objects.new(name,None);bpy.context.collection.objects.link(o);o.location=at

def batch():
 groups={}
 for o in list(bpy.context.scene.objects):
  if o.type=='MESH':groups.setdefault((o.name.split(':')[0],o.data.materials[0].name),[]).append(o)
 for (section,mat),rows in groups.items():
  bpy.ops.object.select_all(action='DESELECT')
  for o in rows:o.select_set(True)
  bpy.context.view_layer.objects.active=rows[0];bpy.ops.object.join();rows[0].name=section+'_'+mat

def export(name):
 batch();bpy.ops.export_scene.gltf(filepath=str(OUT/(name+'.glb')),export_format='GLB',export_yup=True,export_extras=True,export_cameras=False,export_lights=False)
 bpy.ops.wm.save_as_mainfile(filepath=str(OUT/(name+'.blend')))
reset()
wood=material('Honey_oak','8c6240');lightwood=material('Endgrain','b89161');dark=material('Oiled_beams','45382d');stone=material('Foundation_stone','81877d');slate=material('Blue_slate','405560');slate2=material('Weathered_slate','647a7c');glass=material('Greenhouse_glass','9ac7bc',rough=.2,alpha=.26);brass=material('Lantern_brass','ad8c46',.5);warm=material('Amber_lamp','ffcc77',emission=.5);linen=material('Bed_linen','73938d');pillow=material('Pillow','e0ce9d');soil=material('Garden_soil','493e30');leaf=material('Basil_leaves','628d42');clay=material('Terracotta','a56643')
# 2.6 x 2.8 m floor, 2.45 m ridge; 0.9 x 1.55 m clear entrance.
for x in [-1.1,1.1]:
 for y in [-1.2,1.2]:box('Structure:piers',(x,y,.09),(.32,.32,.18),stone,.035)
for i in range(13):box('Structure:floor',(-1.2+i*.2,0,.19),(.194,2.8,.09),lightwood,.006)
for y in [-1.39,1.39]:
 for x in [-1.27,1.27]:beam('Structure:gable',(x,y,.24),(0,y,2.55),.105,dark)
beam('Structure:ridge',(0,-1.5,2.55),(0,1.5,2.55),.13,dark)
# Vertical timber end wall boards with real doorway hole. Triangle height clips boards.
for y in [-1.37,1.37]:
 for i in range(15):
  x=-1.19+i*.17;h=2.28*(1-abs(x)/1.3)
  bottom=1.79 if y<0 and abs(x)<.45 else .24
  if h+.24>bottom:box('Structure:gable_board',(x,y,(h+.24+bottom)/2),(.163,.07,h+.24-bottom),wood,.005)
for x in [-.49,.49]:box('Structure:door_jamb',(x,-1.43,1.0),(.08,.11,1.55),dark)
box('Structure:door_lintel',(0,-1.43,1.8),(1.07,.11,.1),dark)
# Door visibly hinged open, not a painted dark patch.
box('Structure:open_door',(-.665,-1.844,.99),(.9,.07,1.5),wood,.018,rot=(0,0,math.radians(67)))
box('Structure:threshold',(0,-1.57,.16),(1.15,.4,.16),stone,.025)
box('Structure:porch',(0,-1.92,.075),(1.35,.45,.15),lightwood,.02)
# True pitched roof slopes with individual staggered slate courses.
for side in [-1,1]:
 for row in range(9):
  f=(row+.5)/9;x=side*1.36*f;z=2.61-2.4*f
  for col in range(12):
   y=-1.48+(col+.5)*.25+(row%2)*.035
   o=box('Roof:slate',(x,y,z),(.34,.255,.045),slate if (row+col)%3 else slate2,.01);o.rotation_euler[1]=side*math.atan2(2.4,1.36)
 for y in [-1.55,1.55]:beam('Roof:fascia',(side*1.43,y,.17),(0,y,2.68),.09,lightwood)
# Ridge caps.
for i in range(13):box('Roof:ridge_cap',(0,-1.5+i*.25,2.64),(.2,.245,.07),dark)
# Back round window built from rim and muntins.
bpy.ops.mesh.primitive_torus_add(major_radius=.24,minor_radius=.035,major_segments=24,minor_segments=6,location=(0,1.43,1.7),rotation=(math.pi/2,0,0));bpy.context.object.name='Structure:window_rim';bpy.context.object.data.materials.append(lightwood)
box('Structure:window_pane',(0,1.425,1.7),(.43,.015,.43),warm,.15);beam('Structure:muntin',(-.23,1.45,1.7),(.23,1.45,1.7),.025,dark);beam('Structure:muntin',(0,1.45,1.47),(0,1.45,1.93),.025,dark)
# Bed centered inside room; sleeps across floor with real pillow and quilt folds.
box('Bed:frame',(-.15,.15,.3),(1.2,1.5,.16),dark)
box('Bed:mattress',(-.15,.15,.41),(1.12,1.42,.16),linen,.06)
box('Bed:pillow',(-.15,.68,.53),(.65,.32,.15),pillow,.07)
for i in range(5):box('Bed:quilt_seam',(-.15,-.43+i*.2,.5),(1.07,.013,.018),lightwood,.003)
# Reachable kitchenette and stool at left wall, low shelves.
box('Furniture:counter',(-.87,.5,.77),(.45,1.15,.09),lightwood)
for y in [.05,.95]:box('Furniture:counter_leg',(-.87,y,.48),(.07,.07,.55),dark)
for i in range(3):box('Furniture:shelf_book',(-.91,.25+i*.18,1.19),(.22,.12,.2),[linen,clay,lightwood][i])
box('Furniture:shelf',(-.9,.5,1.05),(.4,.95,.05),wood)
box('Furniture:stool',( .77,-.65,.52),(.38,.38,.08),lightwood)
for x in [.63,.91]:
 for y in [-.79,-.51]:box('Furniture:stool_leg',(x,y,.35),(.05,.05,.32),dark)
# Greenhouse bay right beside room with its own reachable front opening.
for x in [1.4,2.18]:
 for y in [-.7,.9]:beam('Glasshouse:post',(x,y,.18),(x,y,1.35 if x<2 else .94),.055,lightwood)
for y in [-.7,.1,.9]:beam('Glasshouse:rafter',(1.35,y,1.4),(2.25,y,.98),.045,lightwood)
box('Glass:roof',(1.8,.1,1.2),(.98,1.65,.02),glass,.002,rot=(0,.44,0));box('Glass:side',(2.2,.1,.57),(.02,1.65,.75),glass,.002)
box('Glasshouse:raised_bed',(1.75,.2,.27),(.65,1.3,.22),wood);box('Glasshouse:soil',(1.75,.2,.39),(.58,1.2,.025),soil)
for i in range(6):
 x=1.55+(i%2)*.34;y=-.3+(i//2)*.42
 beam('Glasshouse:stem',(x,y,.4),(x,y,.7),.018,leaf)
 for k in [-1,1]:o=box('Glasshouse:leaf',(x+k*.08,y,.61),(.17,.09,.025),leaf,.025);o.rotation_euler[1]=k*.4
# Two recognizable hanging lanterns.
for x in [-.67,.67]:
 beam('Structure:lamp_hook',(x,-1.46,1.54),(x,-1.62,1.54),.025,brass);box('Structure:lamp',(x,-1.61,1.35),(.12,.11,.17),warm,.015)
 for z in [1.24,1.46]:box('Structure:lamp_cap',(x,-1.61,z),(.16,.14,.035),brass)
socket('Entrance',(0,-1.92,.24));socket('Sleeping',(-.15,.15,.52));socket('Kitchen',(-.55,.5,.24));export('hearthframe')
reset()
steel=material('Blade_steel','a9c1c5',.72,.3);edge=material('Honed_edge','e4ebdc',.82,.2);fuller=material('Blade_fuller','536d77',.65,.3);bronze=material('Guard_bronze','b58c4f',.65,.35);leather=material('Bound_grip','4c3940');wrap=material('Grip_wrap','97745d')
# Grip origin at hand. Blade diamond cross-section, taper and true pointed tip.
verts=[]
for z,w,t in [(.11,.072,.023),(.19,.07,.023),(.66,.052,.017),(.85,0,0)]:verts.extend([(-w,0,z),(0,-t,z),(w,0,z),(0,t,z)])
faces=[]
for row in range(3):
 for j in range(4):faces.append((row*4+j,row*4+(j+1)%4,(row+1)*4+(j+1)%4,(row+1)*4+j))
poly('Sword:blade',verts,faces,steel)
poly('Sword:fuller',[(-.012,-.024,.2),(.012,-.024,.2),(.008,-.018,.65),(-.008,-.018,.65)],[(0,1,2,3)],fuller)
for side in [-1,1]:beam('Sword:guard',(0,0,.105),(side*.145,0,.085),.035,bronze)
box('Sword:grip',(0,0,-.015),(.052,.045,.19),leather,.012)
for i in range(6):box('Sword:binding',(0,0,-.085+i*.029),(.055,.049,.01),wrap,.003)
box('Sword:pommel',(0,0,-.135),(.077,.067,.057),bronze,.02)
socket('Grip',(0,0,0));socket('Tip',(0,0,.85));export('wayfarer-sword')
print('Original hero assets exported',OUT)
