/* Developer-only original rig export. Import in an isolated workshop browser. */
import * as T from '../vendor/three.module.js';
import {GLTFExporter} from '../vendor/GLTFExporter.js';
import {createTraveler} from '../traveler-rig.js';
export async function exportTraveler(){
 const owned=[],rig=createTraveler(T,r=>owned.push(r));
 rig.update({pose:'walk',t:0,appearance:{skin:'#dcb38a',hair:'#634332'},gear:{head:{visual:'cap'}},worn:true,calm:true});
 rig.root.name='Alder_storybook_traveler';
 const q=a=>new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),a).toArray();
 const nod=new T.AnimationClip('quiet_attention',2,[new T.QuaternionKeyframeTrack('head.quaternion',[0,1,2],[...q(0),...q(-.1),...q(0)])]);
 const data=await new GLTFExporter().parseAsync(rig.root,{binary:true,animations:[nod],onlyVisible:false});
 owned.forEach(r=>r.dispose());rig.dispose();return data;
}
