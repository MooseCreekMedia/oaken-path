/* Local Blender GLB resources; no simulation, item issuance or storage. */
import {GLTFLoader} from './vendor/GLTFLoader.js';
export function loadHeroes(T){
 const state={ready:false,error:null,house:null,sword:null,pot:null,stump:null,disposed:false};
 const loader=new GLTFLoader();loader.loadAsync('/assets/hero/woodland-stump.glb').then(g=>{state.stump=g.scene;if(state.disposed)state.dispose();}).catch(()=>{});loader.loadAsync('/assets/curated/pot-v1.glb').then(g=>{state.pot=g.scene;state.pot.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.material.side=T.DoubleSide;}});if(state.disposed)state.dispose();}).catch(()=>{});
 state.promise=Promise.all(['hearthframe','wayfarer-sword'].map(name=>loader.loadAsync('/assets/hero/'+name+'.glb'))).then(([house,sword])=>{
  state.house=house.scene;state.sword=sword.scene;state.ready=true;
  for(const tree of [state.house,state.sword])tree.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.material.side=T.DoubleSide;}});
  if(state.disposed)state.dispose();return state;
 }).catch(error=>{state.error=String(error.message||error);return state;});
 state.dispose=()=>{state.disposed=true;for(const tree of [state.house,state.sword,state.pot,state.stump])tree?.traverse(o=>{if(o.isMesh){o.geometry.dispose();for(const m of [].concat(o.material))m.dispose();}});};
 return state;
}
