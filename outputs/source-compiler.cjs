/* Explainable, bounded authoring-time text compiler. No runtime AI. */
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
global.JourneyEngine=require('./journey-engine.js');const DNA=require('./journey-dna.js');
const catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'item-catalog.json')));
const hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const lex={locations:/\b(forest|river|city|road|mountain|desert|island|orchard|cave|sea|mill|snow|poppy|emerald)\b/gi,roles:/\b(wizard|witch|stranger|scarecrow|woodman|lion|keeper|sailor|merchant)\b/gi,food:/\b(bread|fish|apple|water|pancake|rice|fruit)\b/gi,tools:/\b(staff|axe|knife|lantern|rope|hat|shoes|silver|bell|compass)\b/gi,transport:/\b(boat|train|horse|balloon|cyclone|ship)\b/gi,hazards:/\b(storm|rain|flood|wolves|wolf|darkness|sleep|fire|poppy)\b/gi,actions:/\b(cook|fish|fight|rest|sleep|climb|fly|row|build)\b/gi};
function ingest(bytes,meta){
 if(bytes.length>1000000||!bytes.length)throw Error('Source must be 1–1000000 bytes');
 let text=new TextDecoder('utf-8',{fatal:true}).decode(bytes).replace(/\r\n?/g,'\n').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'');
 if(!meta||!['original','public-domain-USA','licensed'].includes(meta.rightsBasis)||!['author','title','sourceURL'].every(k=>typeof meta[k]==='string'&&meta[k].trim()&&meta[k].length<=1000))throw Error('Source title, author, URL and declared rightsBasis required');
 const sections=[];const re=/^(?:#{1,3}[^\n]+|Chapter [IVX]+\n[^\n]+|\d{1,2}\.[ \t]+[A-Z][^\n]+)$/gm;let m;
 while((m=re.exec(text)))sections.push({title:m[0].replace(/^#+\s*/,'').replace(/^Chapter [IVX]+\n/,''),start:m.index,end:text.length});
 // Gutenberg has a contents list and then the real chapter headings. Prefer later duplicate headings.
 const seen=new Set();const unique=sections.reverse().filter(x=>{const k=x.title.replace(/^\d+\.\s*/, '').trim();if(seen.has(k))return false;seen.add(k);return true;}).reverse();
 if(!unique.length)unique.push({title:meta.title,start:0,end:text.length});
 unique.forEach((s,i)=>s.end=unique[i+1]?.start??text.length);
 const paragraphs=[];const pr=/\S[^\n]*(?:\n(?!\n)[^\n]+)*/g;let pm;while((pm=pr.exec(text))&&paragraphs.length<10000)paragraphs.push({start:pm.index,end:pm.index+pm[0].length});
 const candidates=[];for(const [category,re]of Object.entries(lex)){re.lastIndex=0;while((m=re.exec(text))&&candidates.filter(x=>x.category===category).length<80)candidates.push({category,term:m[0].toLowerCase(),offset:m.index,confidence:.65,evidence:text.slice(Math.max(0,m.index-24),m.index+50).replace(/\s+/g,' ')});}
 return {format:'JourneyDNA-0.1',id:meta.id||'compiled-'+hash(bytes).slice(0,10),title:meta.title,source:{...meta,sha256:hash(text),downloadSHA256:hash(bytes),form:'UTF-8 text',characters:text.length},sections:unique,paragraphs,candidates,orderedAnchors:unique.map((s,i)=>({id:'chapter-'+i,next:i+1<unique.length?'chapter-'+(i+1):null,sourceStart:s.start})),sourceText:text,reviewRequired:true,mapping:meta.chapterSelection?{sections:meta.chapterSelection}:undefined};
}
function compile(d){
 if(d.format!=='JourneyDNA-0.1'||typeof d.sourceText!=='string'||d.sourceText.length>1000000)throw Error('Invalid bounded DNA draft');
 const actual=ingest(Buffer.from(d.sourceText),d.source);if(actual.source.sha256!==d.source.sha256)throw Error('Source hash changed: re-ingest source and review mappings');
 if(!Array.isArray(d.candidates)||d.candidates.length>1000)throw Error('Invalid candidate list');
 if(!Array.isArray(d.sections)||d.sections.length>128||d.sections.some(s=>typeof s.title!=='string'||s.title.length>150||!Number.isInteger(s.start)||!Number.isInteger(s.end)||s.start<0||s.end<=s.start||s.end>d.sourceText.length))throw Error('Invalid chapter offsets');
 const requested=d.mapping?.sections;const selected=requested?requested.map(i=>{if(!Number.isInteger(i)||!d.sections[i])throw Error('Invalid chapter selection');return d.sections[i];}):d.sections.filter((_,i)=>i%Math.max(1,Math.floor(d.sections.length/6))===0).slice(0,6);
 const cover=[];const chapters=selected.map((s,i)=>{
 const text=d.sourceText.slice(s.start,s.end).toLowerCase(); const locale=s.title.toLowerCase()+' '+text.slice(0,900);let biome='meadow',palette=['#304b4c','#d3b677'];
 const title=s.title.toLowerCase();
 const rules=[[/snow|mountain|ice/,'alpine',['#273b53','#adc4cc']],[/river|sea|water|flood/,'river',['#263d54','#83aab0']],[/machine|factory/,'neon',['#24354c','#79c4b7']],[/emerald|city/,'city',['#153d35','#6cbd8e']],[/forest|tree|wood|scarecrow|poppy/,'goldwood',['#293c38','#b0a167']],[/dark|cave/,'cavern',['#1d253f','#9084aa']],[/humbug|archive/,'ruins',['#39434a','#b2a579']],[/home/,'village',['#493b42','#d6b68b']]];
 let rule=rules.find(([re])=>re.test(title));
 if(!rule&&!/cyclone|returning/.test(title)){const scores=rules.map(r=>({r,n:(text.match(new RegExp('\\b(?:'+r[0].source+')\\b','g'))||[]).length})).sort((a,b)=>b.n-a.n);if(scores[0]?.n>3)rule=scores[0].r;}
 if(rule){biome=rule[1];palette=rule[2];}
 const terms=actual.candidates.filter(x=>x.offset>=s.start&&x.offset<s.end);const role=terms.find(x=>x.category==='roles')?.term||'roadside stranger';const hazard=terms.find(x=>x.category==='hazards')?.term||'briar';
 const ids=[...new Set(['hedge-knife','bedroll-harness','camp-flint','fishing-kit','cookpot-carrier',...(text.includes('silver')?['silver-road-staff','orchard-crown']:['starglass-staff'])])];
 cover.push({chapter:s.title,sourceRange:[s.start,s.end],generatedBiome:biome,generatedPalette:palette,supported:['walk','battle','gather','discovery','rest'],unsupported:[...new Set(terms.filter(x=>x.category==='transport'||x.category==='actions'&&!['cook','fish','fight','rest','sleep'].includes(x.term)).map(x=>x.term))],assetRecipes:ids.filter(x=>x.startsWith('silver-')||x==='orchard-crown'),assetRequests:terms.filter(x=>x.category==='tools'&&!['staff','hat'].includes(x.term)).map(x=>({term:x.term,status:'curated catalog match or unsupported; manual art review',sourceOffset:x.offset}))});
 return {name:s.title.slice(0,70),biome,steps:10,palette,pool:'chapter-'+i,landmark:s.title.replace(/^\d+\.\s*/,'').slice(0,70),story:'An encounter with '+role+'; '+hazard+' changes the road.',campSites:[{kind:biome==='cavern'?'shelter':'clearing',name:'Waytent · '+s.title.slice(0,55),water:biome==='river'}],beats:[{kind:'battle',family:/wolf/.test(text)?'wolf':biome==='neon'?'golem':'wraith',name:hazard+' sentinel',weight:4},{kind:'gather',name:'Road provisions',weight:2},{kind:'discovery',name:role+'’s keepsake',weight:3},{kind:'sanctuary',name:'The folded home',weight:1}],_ids:ids};});
 const pools={};for(const c of chapters){pools[c.pool]=c._ids.map(id=>({id,weight:id==='silver-road-staff'?3:1}));delete c._ids;}
 const draft={dnaVersion:1,id:d.id,title:d.title,seed:d.source.sha256.slice(0,24),provenance:{kind:d.source.rightsBasis==='original'?'original':'authorized',note:(d.source.author+' · '+d.source.title+' · '+d.source.sourceURL+' · '+d.source.rightsBasis+'; author review required; text SHA256 '+d.source.sha256).slice(0,1000)},chapters,loot:[{key:'road-keepsake',name:'Road keepsake',kind:'charm',rarity:1,power:2,glow:'#b3d7bd',perk:'ward'}],pools};
 const route=DNA.compile(draft);const I=require('./inventory.js');if(!compile.catalogReady){I.configure(catalog);compile.catalogReady=true;}I.validateJourney(route);
 return {route,coverage:{version:1,source:d.source,chapterCoverage:cover,limitations:['Lexicon extraction is approximate; manual chapter/rights review required','No film/PDF/EPUB adapter','Transport nouns are recorded, not implemented','Two curated original asset families; no arbitrary art synthesis']}};
}
function write(file,text){if(!fs.existsSync(file)||fs.readFileSync(file,'utf8')!==text)fs.writeFileSync(file,text);}
if(require.main===module){try{const [op,input,output,metadata]=process.argv.slice(2);if(op==='ingest'){if(!/\.(txt|md)$/i.test(input))throw Error('Supported source formats: UTF-8 TXT and Markdown');const b=fs.readFileSync(input);const m=JSON.parse(fs.readFileSync(metadata));write(output,JSON.stringify(ingest(b,m),null,2));}else if(op==='compile'){if(fs.statSync(input).size>3000000)throw Error('DNA draft exceeds 3 MB');const result=compile(JSON.parse(fs.readFileSync(input)));write(output,JSON.stringify(result.route,null,2));write(output.replace(/\.json$/, '')+'.coverage.json',JSON.stringify(result.coverage,null,2));}else throw Error('Use ingest source.txt draft.json provenance.json | compile draft.json journey.json');}catch(e){console.error(e.message);process.exitCode=1;}}
module.exports={ingest,compile};
