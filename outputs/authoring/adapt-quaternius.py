"""Private intake -> game-embedded avatar. QAL-conservative, NOT a raw CC0 pack.
Blender 5.2: --background --python this.py -- PRIVATE_SELECTED_DIR PRIVATE_BLEND OUTPUT_GLB
Original assets Quaternius, archive license snapshots recorded separately.
"""
import bpy,bmesh,pathlib,sys,json,math
src,blend,out=map(pathlib.Path,sys.argv[sys.argv.index('--')+1:]);bpy.ops.wm.read_factory_settings(use_empty=True)
def load(name):
 # Some upstream glTF normal URIs have a redundant _png suffix; create only private aliases.
 for gltf in src.rglob('*.gltf'):
  content=json.loads(gltf.read_text())
  for image in content.get('images',[]):
   uri=image.get('uri','');target=gltf.parent/uri
   if uri and not target.exists():
    alternatives=list(src.rglob(uri.replace('_png.png','.png')))
    if alternatives:target.write_bytes(alternatives[0].read_bytes())
 before=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=str(next(src.rglob(name))));return list(set(bpy.data.objects)-before)
clothes=load('Male_Ranger.gltf');rig=next(o for o in clothes if o.type=='ARMATURE');rig.name='OakenTraveler';meshes=[o for o in clothes if o.type=='MESH' and o.name!='Icosphere'];
for o in clothes:
 if o.type!='ARMATURE' and o not in meshes:bpy.data.objects.remove(o,do_unlink=True)
base=load('Superhero_Male_FullBody.gltf')
for o in base:
 if o.type!='MESH' or o.name.startswith('Icosphere'):continue
 if o.name.startswith('SuperHero_Male'):
  # Retain sourced head/neck and actual weighted hands, remove hidden nude torso.
  allowed={g.index for g in o.vertex_groups if g.name=='Head' or g.name=='neck_01' or any(g.name.startswith(x) for x in ['hand_','thumb_','index_','middle_','pinky_','ring_'])};bm=bmesh.new();bm.from_mesh(o.data);bm.verts.ensure_lookup_table();drop=[v for v in o.data.vertices if sum(g.weight for g in v.groups if g.group in allowed)<.5];bmesh.ops.delete(bm,geom=[bm.verts[i] for i in [v.index for v in drop]],context='VERTS');bm.to_mesh(o.data);bm.free()
 o.name='FaceSkin' if o.name.startswith('SuperHero') else o.name;meshes.append(o)
for name in ['Hair_SimpleParted.gltf','Hair_Beard.gltf']:
 new=load(name);meshes += [o for o in new if o.type=='MESH' and not o.name.startswith('Icosphere')]
for o in meshes:
 world=o.matrix_world.copy();sourceRig=next((m.object for m in o.modifiers if m.type=='ARMATURE' and m.object),None)
 if sourceRig and sourceRig!=rig:
  # Rebind vertices using weighted source->target rest frames (hair source Head is at origin).
  transforms={g.index:(rig.matrix_world@rig.data.bones[g.name].matrix_local)@(sourceRig.matrix_world@sourceRig.data.bones[g.name].matrix_local).inverted() for g in o.vertex_groups if g.name in rig.data.bones and g.name in sourceRig.data.bones}
  for v in o.data.vertices:
   p=world@v.co;weights=[g for g in v.groups if g.group in transforms];total=sum(g.weight for g in weights)
   if total:
    from mathutils import Vector
    v.co=sum(((transforms[g.group]@p)*g.weight for g in weights),Vector((0,0,0)))/total
   else:v.co=p
  from mathutils import Matrix
  world=Matrix.Identity(4)
 o.parent=None;o.matrix_world=world
 for mod in o.modifiers:
  if mod.type=='ARMATURE':mod.object=rig
 if not any(m.type=='ARMATURE' for m in o.modifiers):mod=o.modifiers.new('Skin','ARMATURE');mod.object=rig
 # Original imported transform and weights preserved. All kits share named bind skeleton.
 o.hide_set(False);o.hide_viewport=False;o.hide_render=False
for o in list(bpy.data.objects):
 if o not in meshes and o!=rig:bpy.data.objects.remove(o,do_unlink=True)
# Load only selected compatible library clips, no second mannequin.
new=load('UAL2_Standard.glb');wanted=['Idle_No_Loop','Walk_Carry_Loop','Farm_PlantSeed','Sword_Regular_Combo','Consume','LayToIdle'];
for o in new:bpy.data.objects.remove(o,do_unlink=True)
for a in list(bpy.data.actions):
 if a.name not in wanted:bpy.data.actions.remove(a)
rig.animation_data_create();rig.animation_data.action=bpy.data.actions['Idle_No_Loop'];rig.animation_data.action_slot=rig.animation_data.action.slots[0]
# Meaningful socket empties, exported with the exact deforming skeleton.
for name,bone in {'HAND_R':'hand_r','HAND_L':'hand_l','BACK':'spine_03','HEAD':'Head','FEET':'root','BOW':'hand_l','QUIVER':'spine_03'}.items():
 e=bpy.data.objects.new('SOCKET_'+name,None);bpy.context.collection.objects.link(e);e.parent=rig;e.parent_type='BONE';e.parent_bone=bone;e.location=(0,0,0)
for img in bpy.data.images:
 if img.size[0]>512:img.scale(512,512)
 if img.source=='FILE':
  try:img.pack()
  except:pass
for mat in bpy.data.materials:
 if not mat.use_nodes:continue
 p=next((n for n in mat.node_tree.nodes if n.type=='BSDF_PRINCIPLED'),None)
 if p:p.inputs['Roughness'].default_value=.83;p.inputs['Metallic'].default_value=.03
# Three geometry recipes share the same deform skeleton and bind-space identity.
rig.data.pose_position='REST'
for source in list(meshes):
 for label,ratio in [('LOD0_',.22),('LOD1_',.55)]:
  copy=source.copy();copy.data=source.data.copy();copy.name=label+source.name;bpy.context.collection.objects.link(copy);bpy.context.view_layer.objects.active=copy
  dec=copy.modifiers.new('Oaken_detail_budget','DECIMATE');dec.ratio=ratio;dec.use_collapse_triangulate=True
  while copy.modifiers.find(dec.name)>0:bpy.ops.object.modifier_move_up(modifier=dec.name)
  bpy.ops.object.modifier_apply(modifier=dec.name)
rig.data.pose_position='POSE'
bpy.context.scene.render.fps=24;bpy.context.scene.frame_set(0)
for o in bpy.data.objects:o.select_set(True)
bpy.context.view_layer.objects.active=rig
blend.parent.mkdir(parents=True,exist_ok=True);out.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(blend))
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB',use_selection=True,export_animation_mode='ACTIONS',export_anim_single_armature=True,export_force_sampling=True,export_skins=True,export_yup=True)
print('ASSET_CHECK',json.dumps({'meshes':[(o.name,len(o.data.vertices)) for o in meshes],'bones':len(rig.data.bones),'clips':list(bpy.data.actions.keys()),'glbBytes':out.stat().st_size}))
