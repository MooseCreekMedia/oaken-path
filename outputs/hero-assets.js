/* Local Blender GLB resources; no simulation, item issuance or storage. */
import {GLTFLoader} from './vendor/GLTFLoader.js';
export function loadHeroes(T){
 const state={ready:false,error:null,house:null,sword:null,disposed:false};
 const loader=new GLTFLoader();
 state.promise=Promise.all(['hearthframe','wayfarer-sword'].map(name=>loader.loadAsync('/assets/hero/'+name+'.glb'))).then(([house,sword])=>{
  state.house=house.scene;state.sword=sword.scene;state.ready=true;
  for(const tree of [state.house,state.sword])tree.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.material.side=T.DoubleSide;}});
  if(state.disposed)state.dispose();return state;
 }).catch(error=>{state.error=String(error.message||error);return state;});
 state.dispose=()=>{state.disposed=true;for(const tree of [state.house,state.sword])tree?.traverse(o=>{if(o.isMesh){o.geometry.dispose();for(const m of [].concat(o.material))m.dispose();}});};
 return state;
}
