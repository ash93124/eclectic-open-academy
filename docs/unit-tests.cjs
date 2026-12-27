const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'../public');
const mod=require(root+'/model.js');
assert.equal(Math.round(mod.runoff(40,10000,30)),268);
assert.equal(Math.round(mod.runoff(40,10000,60)),196);
assert.equal(mod.runoff(40,10000,0),340);
assert.equal(mod.runoff(40,10000,100),100);
assert.equal(mod.runoff(0,10000,50),0);
assert.deepEqual(mod.budget(1000000,[25,25,20,15],500),{total:85,remaining:150000,perResident:2000,valid:true});
assert.equal(mod.budget(1000000,[100,25,20,15],500).valid,false);
assert.equal(mod.comparisonValid('20% green','evidence'),false);
assert.equal(mod.comparisonValid('60% green',''),false);
assert.equal(mod.comparisonValid('60% green','fixed rainfall and area'),true);
const town={checks:[0,1,2,3],choice:'60% green',evidence:'fixed rainfall',decision:'consult residents',budget:1000000,alloc:[25,25,20,15],pop:500,presentation:'test locally'};
assert.equal(mod.projectValid(town),true);
assert.equal(mod.projectValid({...town,checks:[0,1,3]}),false);
assert.equal(mod.projectValid({...town,presentation:''}),false);
const ctx={window:{}};vm.runInNewContext(fs.readFileSync(root+'/data.js','utf8'),ctx);const d=ctx.window.ACADEMY_DATA;
assert.equal(d.departments.length,14);assert.equal(d.departments.reduce((n,x)=>n+x.courses.length,0),425);assert.equal(d.resources.length,120);assert.equal(new Set(d.resources.map(x=>x.url)).size,d.resources.length);
const ids=new Set(d.resources.map(x=>x.id));for(const dep of d.departments){assert.equal(new Set(dep.courses).size,dep.courses.length);assert(dep.mappings.length>0);for(const g of dep.mappings)for(const id of g.resourceIds)assert(ids.has(id));}
for(const id of d.labResources)assert(ids.has(id));assert.equal(d.labResources.length,4);
const html=fs.readFileSync(root+'/index.html','utf8');for(const [,src] of html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g))assert(fs.existsSync(path.join(root,src)),src);
// Exercise initial page routing and rendering in a minimal DOM harness. This is not a real browser.
const elems=new Map();class Element{constructor(){this.innerHTML='';this.textContent='';this.value='';this.dataset={};this.checked=false;this.hidden=true;this.attrs={}}setAttribute(k,v){this.attrs[k]=v}removeAttribute(k){delete this.attrs[k]}focus(){}querySelectorAll(){return []}querySelector(k){return el(k)}};
function el(k){if(!elems.has(k))elems.set(k,new Element);return elems.get(k)}
const mem={};const sandbox={console,window:{ACADEMY_DATA:d,AcademyModel:mod,addEventListener(){},scrollTo(){}},document:{querySelector:el,querySelectorAll:()=>[],documentElement:el('html'),addEventListener(){},title:''},location:{hash:'#home'},localStorage:{getItem:k=>mem[k]||null,setItem:(k,v)=>mem[k]=v},Intl,Date,confirm:()=>true};
vm.createContext(sandbox);vm.runInContext(fs.readFileSync(root+'/app.js','utf8'),sandbox);assert.match(el('#main').innerHTML,/Follow your curiosity/);assert.equal((el('#map').innerHTML.match(/class="room"/g)||[]).length,14);el('#campus-search').value='differential equations';el('#campus-search').oninput();assert.equal((el('#map').innerHTML.match(/class="room"/g)||[]).length,1);
for(const [hash,expected] of [['#courses','Course catalog'],['#library','Open resource library'],['#journal','My study journal'],['#progress','Your learning journey'],['#room/math','Math &amp; Data Workshop'],['#town','Design a resilient town']]){sandbox.location.hash=hash;vm.runInContext('page()',sandbox);assert(el('#main').innerHTML.includes(expected),hash)}
assert.match(el('#town-stage').innerHTML,/Explore: where does rainfall go/);assert.equal(el('#runoff').textContent,'268');assert(JSON.parse(mem['eclectic-academy-rc01']).explored.includes('math'));
console.log('PASS: pure model calculations, budget validation, checkpoint gates, 14 departments, 425 catalog records, 120 unique resource URLs, valid mapping refs, local assets, simulated DOM home/search/route rendering, simulated persistence.');
el('#rain').oninput({target:{value:'50'}});assert.equal(el('#rain-volume').textContent,'500');
el('#green').oninput({target:{value:'60'}});assert.equal(el('#runoff').textContent,'245');
el('#checkpoint').onclick();assert.match(el('#town-stage').innerHTML,/Investigate: compare two models/);
vm.runInContext("state.town.choice='20% green'",sandbox);el('#checkpoint').onclick();assert.match(el('#lab-status').textContent,/shorter/);
vm.runInContext("state.town.choice='60% green'",sandbox);el('#evidence').oninput({target:{value:'Same rainfall, different green area.'}});el('#checkpoint').onclick();assert.match(el('#town-stage').innerHTML,/allocate a town budget/);
el('#alloc0').oninput({target:{value:'100'}});el('#checkpoint').onclick();assert.match(el('#lab-status').textContent,/100% or less/);
el('#alloc0').oninput({target:{value:'25'}});el('#checkpoint').onclick();assert.match(el('#town-stage').innerHTML,/civic design proposal/);
el('#decision').oninput({target:{value:'Consult residents and investigate a rain garden.'}});el('#checkpoint').onclick();assert.match(el('#town-stage').innerHTML,/present your project/);
el('#presentation').oninput({target:{value:'The model is illustrative; collect local data.'}});el('#checkpoint').onclick();
const saved=JSON.parse(mem['eclectic-academy-rc01']);assert.equal(saved.town.checks.length,5);assert.equal(saved.notes[0].category,'Project');assert(saved.finished.includes('town'));
console.log('PASS: simulated event handlers for all five town checkpoints, invalid-answer feedback, over-budget feedback, project persistence.');
