import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('all dream API requests explicitly request no response storage',()=>{
 const single=read('app/page.tsx'),series=read('app/DreamSeries.tsx');
 for(const [source,count] of [[single,1],[series,2]]){
  assert.equal((source.match(/requestAI\("dream-/g)||[]).length,count);
  assert.equal((source.match(/JSON\.stringify\(\{store:false,input:/g)||[]).length,count);
  assert.equal((source.match(/window\.confirm\(/g)||[]).length,count);
  assert.equal((source.match(/signal:controller\.signal/g)||[]).length,count);
 }
 assert.match(series,/history\.slice\(0,30\)/);
 assert.match(series,/直近\$\{Math\.min\(history\.length,30\)\}件/);
});
