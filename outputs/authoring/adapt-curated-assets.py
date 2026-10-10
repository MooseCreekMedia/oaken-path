"""Adapt three Kenney Mini Dungeon CC0 props; Blender 5.2, deterministic metres/pivots."""
import bpy,sys,pathlib,json,hashlib
from mathutils import Vector
r=pathlib.Path(sys.argv[sys.argv.index('--')+1]);rows=[]
for name,height in [('pot',.32),('chair',.82),('barrel',.65)]:
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 bpy.ops.import_scene.gltf(filepath=str(r/'source'/(name+'.glb')))
 meshes=[o for o in bpy.context.scene.objects if o.type=='MESH'];coords=[o.matrix_world@Vector(v) for o in meshes for v in o.bound_box];lo=Vector(tuple(min(p[i] for p in coords) for i in range(3)));hi=Vector(tuple(max(p[i] for p in coords) for i in range(3)));scale=height/(hi.z-lo.z)
 # Bake original transforms, normalize floor pivot and scale; retain original mesh detail.
 for o in meshes:
  matrix=o.matrix_world.copy()
  for v in o.data.vertices:v.co=(matrix@v.co-Vector(((lo.x+hi.x)/2,(lo.y+hi.y)/2,lo.z)))*scale
  o.matrix_world.identity();o.parent=None
  o.data.materials.clear();m=bpy.data.materials.get('Oaken_'+name) or bpy.data.materials.new('Oaken_'+name);m.diffuse_color=({'pot':(.18,.27,.29,1),'chair':(.38,.27,.17,1),'barrel':(.44,.33,.21,1)}[name]);m.use_nodes=True;m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=m.diffuse_color;m.node_tree.nodes.get('Principled BSDF').inputs['Roughness'].default_value=.85;o.data.materials.append(m)
 bpy.ops.export_scene.gltf(filepath=str(r/(name+'-v1.glb')),export_format='GLB',export_yup=True,export_cameras=False,export_lights=False)
 tri=sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in meshes)
 rows.append({'id':'kenney-'+name+'-v1','producer':'Kenney','origin':'https://kenney.nl/assets/mini-dungeon','packURL':'https://kenney.nl/media/pages/assets/mini-dungeon/6cd72dc849-1785314274/kenney_mini-dungeon.zip','packFile':'Models/GLB format/'+name+'.glb','license':'CC0-1.0','licenseSnapshot':'LICENSE-KENNEY.txt','accessed':'2026-10-11','creditRequired':False,'standaloneRedistributionForbidden':False,'sourceSHA256':hashlib.sha256((r/'source'/(name+'.glb')).read_bytes()).hexdigest(),'meshVersion':1,'materialVersion':1,'heightMetres':height,'pivot':'bottom centre','runtimeUp':'+Y','socket':'floor','triangles':tri,'texturePixels':0,'LOD':'single tiny-window mesh','adaptation':'Baked transforms; metre height and bottom pivot; original Oaken matte palette replaces atlas materials. No rig.'})
(r/'catalog.json').write_text(json.dumps(rows,indent=2))
