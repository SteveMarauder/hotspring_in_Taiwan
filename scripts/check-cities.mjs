import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=new URL('../dist/',import.meta.url),read=file=>readFile(new URL(file,root),'utf8');
const app=await read('kaohsiung.js');new vm.Script(app);
for(const city of ['kaohsiung','tainan']){
 const ctx=vm.createContext({window:{}});for(const file of [city+'-data.js',city+'-photos.js','kaohsiung-i18n.js',...(city==='tainan'?['tainan-i18n.js']:[])])vm.runInContext(await read(file),ctx,{filename:file});
 const data=ctx.window.YU_TAINAN||ctx.window.YU_KAOHSIUNG,photos=ctx.window.YU_TN_PHOTOS||ctx.window.YU_KH_PHOTOS,copy=ctx.window.YU_KH_I18N;
 assert.equal(data.places.length,city==='tainan'?8:9);assert.equal(new Set(data.places.map(p=>p.id)).size,data.places.length);assert.equal(data.slug,city);
 for(const p of data.places){
  for(const key of ['name','district','tag','desc','transport','note','caption',...(p.category==='hotspring'?['bathing','price']:[])]){assert.equal(p[key].length,4,`${p.id}.${key}`);assert.ok(p[key].every(s=>typeof s==='string'&&s.trim()),`${p.id}.${key}`)}
  for(const key of ['source','photoSource','extra','coordinateSource','bathUrl'])if(p[key])assert.equal(new URL(p[key]).protocol,'https:');
  assert.ok(p.lat>22&&p.lat<24&&p.lng>119.8&&p.lng<121,`${p.id} coordinates`);assert.ok(p.coordinateSource);assert.equal(new URL(photos[p.id]).protocol,'https:');assert.ok(data.categories.includes(p.category));
  for(const metric of ['access','popularity'])assert.ok(Number.isInteger(p.rating[metric])&&p.rating[metric]>=1&&p.rating[metric]<=5,p.id);assert.equal(p.rating.reason.length,4);assert.ok(p.rating.reason.every(s=>s.trim()));
  if(p.category==='hotspring')assert.ok(p.bathUrl,`Actual bathing details required: ${p.id}`);
 }
 assert.equal(data.places.filter(p=>p.category==='hotspring').length,city==='tainan'?2:1);
 for(const[key,values]of Object.entries(copy)){assert.equal(values.length,4,key);assert.ok(values.every(v=>typeof v==='string'&&v.trim()),key)}
 const html=await read(city+'.html');for(const key of [...html.matchAll(/data-k="([^"]+)"/g),...app.matchAll(/\bt\('([^']+)'/g)].map(m=>m[1]))assert.ok(copy[key],`Missing ${city} translation: ${key}`);
 for(const cat of data.categories)assert.ok(copy[cat]);assert.ok(html.includes('id="city-map"'));assert.ok(html.includes('leaflet.js'));assert.ok(html.includes('id="kh-sort"'));
 console.log(`PASS ${city}: ${data.places.length} unique mapped sights; springs, four-language content, sources and editorial rating inputs.`);
}
