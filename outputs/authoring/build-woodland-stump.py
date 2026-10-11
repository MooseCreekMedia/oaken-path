"""Original P0.9 hollow oak stump/fungi study. Blender source; no external art.
Run: Blender --background --factory-startup --python this_file -- output_dir
"""
import bpy,math,sys,pathlib,random
from mathutils import Vector
out=pathlib.Path(sys.argv[sys.argv.index('--')+1]);out.mkdir(parents=True,exist_ok=True)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
def mat(name,color):
 m=bpy.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True;m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*color,1);m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.9;return m
bark=mat('Oak_furrow',(.20,.105,.045));endgrain=mat('Honey_endgrain',(.48,.30,.12));moss=mat('Velvet_moss',(.26,.34,.08));cap=mat('Amber_bracket',(.61,.29,.08));cream=mat('Fungus_edge',(.83,.69,.39))
def poly(name,vertices,faces,m):
 mesh=bpy.data.meshes.new(name);mesh.from_pydata(vertices,[],faces);mesh.update();o=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(o);o.data.materials.append(m);return o
n=36;v=[]
for k,(z,r) in enumerate([(0,.46),(.16,.37),(.58,.29),(.66,.31)]):
 for i in range(n):
  a=i/n*math.tau;rr=r*(1+.09*math.sin(i*2.3)+.05*math.cos(i*.7+k));v.append((math.cos(a)*rr,math.sin(a)*rr,z+(0 if k==0 else .025*math.sin(i*.7))))
faces=[]
for k in range(3):
 for i in range(n):faces.append((k*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n,(k+1)*n+i))
poly('Furrowed_oak',v,faces,bark)
# A real hollow, scalloped cut lip, with dark floor and visible growth rings.
v=[]
for r,z in [(.31,.66),(.19,.655),(.15,.49)]:
 for i in range(n):a=i/n*math.tau;v.append((math.cos(a)*r,math.sin(a)*r,z+.02*math.sin(i*.7)))
f=[]
for k in range(2):
 for i in range(n):f.append((k*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n,(k+1)*n+i))
poly('Hollow_cut_lip',v,f,endgrain);poly('Hollow_floor',[(0,0,.48)]+v[2*n:],[tuple(range(n+1))],bark)
def tube(name,points,r,m):
 curve=bpy.data.curves.new(name,'CURVE');curve.dimensions='3D';curve.resolution_u=3;curve.bevel_depth=r;curve.bevel_resolution=1;s=curve.splines.new('POLY');s.points.add(len(points)-1)
 for p,co in zip(s.points,points):p.co=(*co,1)
 o=bpy.data.objects.new(name,curve);bpy.context.collection.objects.link(o);o.data.materials.append(m);bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.convert(target='MESH');o.select_set(False)
for i in range(11):
 a=i/11*math.tau;tube('Twisting_root',[(math.cos(a)*.28,math.sin(a)*.28,.3),(math.cos(a+.1)*.47,math.sin(a+.1)*.47,.08),(math.cos(a+.22)*.70,math.sin(a+.22)*.70,.018)],.025+(i%3)*.008,bark)
for j in range(3):
 r=.215+j*.026;tube('Growth_ring',[(math.cos(i/n*math.tau)*r,math.sin(i/n*math.tau)*r,.675+.02*math.sin(i*.7)) for i in range(n+1)],.003,bark)
for j in range(7):
 a=j*2.4;x=math.cos(a)*.3;y=math.sin(a)*.3;z=.12+j*.065
 bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=6,location=(x,y,z));o=bpy.context.object;o.name='Shelf_fungus';o.scale=(.14,.10,.025);o.data.materials.append(cap if j%2 else cream)
for j in range(9):
 a=j*2.1;bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=1,location=(math.cos(a)*.28,math.sin(a)*.28,.6));o=bpy.context.object;o.name='Moss_cushion';o.scale=(.10,.08,.045);o.data.materials.append(moss)
# Consolidate by material; keep original authored sources reproducible.
for m in [bark,endgrain,moss,cap,cream]:
 rows=[o for o in bpy.context.scene.objects if o.type=='MESH' and o.data.materials and o.data.materials[0]==m]
 bpy.ops.object.select_all(action='DESELECT')
 for o in rows:o.select_set(True)
 bpy.context.view_layer.objects.active=rows[0];bpy.ops.object.join();rows[0].name='Stump_'+m.name
bpy.ops.export_scene.gltf(filepath=str(out/'woodland-stump.glb'),export_format='GLB',export_yup=True,export_cameras=False,export_lights=False)
