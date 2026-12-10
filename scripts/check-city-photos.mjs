import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
let errors=0;
for(const city of ['kaohsiung','tainan']){const ctx=vm.createContext({window:{}});vm.runInContext(await readFile(new URL('../dist/'+city+'-photos.js',import.meta.url),'utf8'),ctx);for(const[id,url]of Object.entries(ctx.window.YU_TN_PHOTOS||ctx.window.YU_KH_PHOTOS)){try{const r=await fetch(url,{signal:AbortSignal.timeout(20000)});if(!r.ok||!r.headers.get('content-type')?.startsWith('image/'))throw Error(r.status+' '+r.headers.get('content-type'));const bytes=(await r.arrayBuffer()).byteLength;if(bytes<10000)throw Error('Unexpectedly small');console.log(`PASS ${city}/${id} ${r.status} ${bytes} bytes`)}catch(e){errors++;console.error(`FAIL ${city}/${id}: ${e.message}`)}}}if(errors)process.exitCode=1;
