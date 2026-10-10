const I=require('../outputs/inventory.js'),P=require('../outputs/persistence.js'),fs=require('node:fs'),assert=require('node:assert/strict');
const catalog=JSON.parse(fs.readFileSync('outputs/item-catalog.json'));I.configure(catalog);
const def=catalog.items.find(x=>x.slot==='weapon');
const recipe={version:1,silhouette:def.visual,color:def.color,material:'journey keepsake'};
let s={bag:[],gear:{},equipped:0,rune:null,next:4,overflow:[],materials:{scrap:50},coins:50,autoSalvage:-1};
for(let id=1;id<=3;id++)s.bag.push({id,archetype:def.id,r:1,star:1,origin:'first-world',affixes:[],appearanceRecipe:{...recipe}});
assert.ok(I.attach(s,1,'ember'));const oldest=JSON.parse(JSON.stringify(s.bag[0]));assert.ok(I.merge(s,[1,2,3]));const item=s.bag[0];assert.equal(item.star,2);assert.notEqual(item.id,oldest.id);assert.deepEqual(item.appearanceRecipe,oldest.appearanceRecipe);assert.deepEqual(item.attachments,['ember']);assert.equal(item.origin,oldest.origin);
s=JSON.parse(JSON.stringify(s));s.routeId='neon-tidelands';assert.deepEqual(I.view(s.bag[0]).appearanceRecipe,recipe);
const modified=JSON.parse(JSON.stringify(catalog));modified.items.find(x=>x.id===def.id).color='#ff00ff';delete require.cache[require.resolve('../outputs/inventory.js')];const nextCatalog=require('../outputs/inventory.js');nextCatalog.configure(modified);assert.equal(nextCatalog.view(s.bag[0]).color,recipe.color);console.log('PASS saved appearance, compatible attachment, merge inheritance/new ID and catalog-color independence');
