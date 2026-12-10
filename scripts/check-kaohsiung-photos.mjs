import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const ctx=vm.createContext({window:{}});vm.runInContext(await readFile(new URL('../dist/kaohsiung-photos.js',import.meta.url),'utf8'),ctx);
let failures=0;
for(const[id,url]of Object.entries(ctx.window.YU_KH_PHOTOS)){try{const r=await fetch(url,{signal:AbortSignal.timeout(20000)}),type=r.headers.get('content-type')||'';if(!r.ok||!type.startsWith('image/'))throw Error(`${r.status} ${type}`);const b=await r.arrayBuffer();if(b.byteLength<10000)throw Error('Image unexpectedly small');console.log(`PASS ${id}: ${r.status}, ${type}, ${b.byteLength} bytes`)}catch(e){failures++;console.error(`FAIL ${id}: ${e.message}`)}}
if(failures)process.exitCode=1;
