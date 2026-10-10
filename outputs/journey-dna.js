/* Original/authorized developer outlines compile to the established route schema. */
(function(root){'use strict';
function compile(d){
 if(!d||JSON.stringify(d).length>200000||d.dnaVersion!==1)throw Error('Expected Journey DNA v1 under 200 KB');
 const allowed=['dnaVersion','id','title','seed','provenance','chapters','loot','pools'];
 if(Object.keys(d).some(k=>!allowed.includes(k)))throw Error('Unsupported DNA field');
 if(!d.provenance||!['original','authorized'].includes(d.provenance.kind)||typeof d.provenance.note!=='string'||!d.provenance.note.trim()||d.provenance.note.length>1000)throw Error('Declare original or authorized provenance');
 if(!Array.isArray(d.chapters)||!d.chapters.length||d.chapters.length>16)throw Error('Expected 1–16 chapters');
 const stages=d.chapters.map(c=>{if(Object.keys(c).some(k=>!['name','biome','steps','palette','beats','landmark','campSites','pool','story','boss'].includes(k)))throw Error('Unsupported chapter concept');return {...c,encounters:c.beats,beats:undefined,templates:['lake-edge','ridge','grove'],landmark:{kind:'landmark',name:c.landmark,weight:1}};});
 const j={version:2,id:d.id,title:d.title,seed:d.seed,catalogVersion:1,worldPack:{version:1,provenance:d.provenance.kind+': '+d.provenance.note,summary:'A source-reviewed expedition compiled from Journey DNA.'},stages,loot:d.loot,pools:d.pools};
 const clean=root.JourneyEngine.validate(JSON.parse(JSON.stringify(j)));const warnings=root.JourneyEngine.warnings(clean);if(warnings.length)throw Error(warnings.join('; '));return clean;
}
root.AcreJourneyDNA={compile};if(typeof module!=='undefined')module.exports=root.AcreJourneyDNA;
})(globalThis);
