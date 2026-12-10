import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=new URL('../dist/',import.meta.url),ctx=vm.createContext({window:{}});
for(const file of ['kaohsiung-data.js','kaohsiung-i18n.js','kaohsiung-photos.js'])vm.runInContext(await readFile(new URL(file,root),'utf8'),ctx,{filename:file});
const data=ctx.window.YU_KAOHSIUNG,copy=ctx.window.YU_KH_I18N,photos=ctx.window.YU_KH_PHOTOS;
assert.equal(data.places.length,9);assert.equal(new Set(data.places.map(p=>p.id)).size,9);
for(const p of data.places){for(const key of ['name','district','tag','desc','transport','note','caption']){assert.equal(p[key].length,4,`${p.id}.${key}`);assert.ok(p[key].every(s=>typeof s==='string'&&s.trim()),`${p.id}.${key}`)}for(const key of ['source','photoSource','extra'])if(p[key])assert.equal(new URL(p[key]).protocol,'https:');assert.equal(new URL(photos[p.id]).protocol,'https:');assert.ok(p.chinese&&p.query&&p.credit);assert.ok(['nature','harbour','culture','hotspring'].includes(p.category));}
assert.equal(data.places.filter(p=>p.transit).length,3);
for(const[k,v]of Object.entries(copy)){assert.equal(v.length,4,k);assert.ok(v.every(s=>s.trim()),k)}
const html=await readFile(new URL('kaohsiung.html',root),'utf8'),js=await readFile(new URL('kaohsiung.js',root),'utf8');
for(const key of [...html.matchAll(/data-k="([^"]+)"/g)].map(m=>m[1]))assert.ok(copy[key],key);
for(const key of [...js.matchAll(/\bt\('([^']+)'/g)].map(m=>m[1]))assert.ok(copy[key],key);
new vm.Script(js);
console.log(`PASS: 9 Kaohsiung sights, ${Object.keys(copy).length} complete four-language messages, photo/source records and 3 city-transit picks.`);
