/* Local Blender GLB resources; no simulation, item issuance or storage. */
import {GLTFLoader} from './vendor/GLTFLoader.js';
export function loadHeroes(T){
 const state={ready:false,error:null,house:null,sword:null,pot:null,stump:null,disposed:false};
 const loader=new GLTFLoader();loader.loadAsync('/assets/hero/woodland-stump.glb').then(g=>{state.stump=g.scene;if(state.disposed)state.dispose();}).catch(()=>{});loader.loadAsync('/assets/curated/pot-v1.glb').then(g=>{state.pot=g.scene;state.pot.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.material.side=T.DoubleSide;}});if(state.disposed)state.dispose();}).catch(()=>{});
 state.promise=Promise.all(['hearthframe','wayfarer-sword'].map(name=>loader.loadAsync('/assets/hero/'+name+'.glb'))).then(([house,sword])=>{
  state.house=house.scene;state.sword=sword.scene;state.ready=true;
  const colors={Bed_linen:'#473647',Endgrain:'#795447',Oiled_beams:'#28272e',Pillow:'#a99486',Honey_oak:'#59423f',Terracotta:'#79504d',Greenhouse_glass:'#70aeb3',Basil_leaves:'#526e70',Garden_soil:'#292430',Blue_slate:'#272e46',Weathered_slate:'#384058',Amber_lamp:'#ffc483',Foundation_stone:'#454052',Lantern_brass:'#bc8b62'};
  state.house.traverse(o=>{if(o.isMesh)for(const m of [].concat(o.material)){if(colors[m.name])m.color.set(colors[m.name]);m.roughness=.95;m.metalness=/brass/.test(m.name)?.4:0;if(m.name==='Amber_lamp'){m.emissive?.set('#ff9c45');m.emissiveIntensity=1.5;}if(m.name==='Greenhouse_glass'){m.opacity=.23;m.depthWrite=false;}}});
  state.pot?.traverse(o=>{if(o.isMesh){o.material.color.set('#453847');o.material.metalness=.4;o.material.roughness=.7;}});
  for(const tree of [state.house,state.sword])tree.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.material.side=T.DoubleSide;}});
  if(state.disposed)state.dispose();return state;
 }).catch(error=>{state.error=String(error.message||error);return state;});
 state.dispose=()=>{state.disposed=true;for(const tree of [state.house,state.sword,state.pot,state.stump])tree?.traverse(o=>{if(o.isMesh){o.geometry.dispose();for(const m of [].concat(o.material))m.dispose();}});};
 return state;
}
