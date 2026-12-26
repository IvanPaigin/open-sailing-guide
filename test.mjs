import fs from 'node:fs';
import {resolve,dirname} from 'node:path';
import assert from 'node:assert/strict';
import quote from './docs/budget.js';
import {guides} from './content/guides.mjs';
assert.deepEqual(quote([3600,300,0,420,480,2000,8]),[4800,600,6800]);
assert.deepEqual(quote([3600,300,0,420,480,2000,7]),[4800,685.71,6800]);
assert.deepEqual(quote([.1,.2,0,0,0,100,3]),[.3,.1,100.3]);
for(const bad of [0,1.5,NaN,-1,1001])assert.equal(quote([1,2,3,4,5,6,bad]),null);
for(const line of fs.readFileSync('docs/data/quotes.csv','utf8').trim().split('\n').slice(1)){
 const n=line.split(',').slice(2).map(Number);
 assert.deepEqual(quote(n.slice(0,7)),n.slice(7));
}
assert.deepEqual(JSON.parse(fs.readFileSync('docs/data/guides.json')),guides);
assert.equal(new Set(guides.map(g=>g.lang+g.slug)).size,20);
for(const g of guides){
 assert(g.sections.length>=3&&g.sections.every(a=>a.length===2&&a.every(Boolean)));
 assert(guides.some(b=>b.lang!==g.lang&&b.slug===g.slug&&b.brand===g.brand));
 const page=fs.readFileSync('docs/'+g.lang+'/'+g.slug+'.html','utf8');
 assert(page.includes(g.answer)&&page.includes('utm_content='+g.lang+'_'+g.slug));
}
let count=0;
for(const root of ['docs','guides','.']){
 for(const file of fs.readdirSync(root,{recursive:root!=='.'})){
 const path=resolve(root,file);
 if(!/\.(md|html)$/.test(path))continue;
 const s=fs.readFileSync(path,'utf8');
 for(const m of s.matchAll(/(?:href="|src="|\]\()([^")]+)["\)]/g)){
 if(!m[1].startsWith('https://'))assert(fs.existsSync(resolve(dirname(path),m[1])),path+' '+m[1]);
 count++;
 }
 for(const m of s.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/g))JSON.parse(m[1]);
 }
}
console.log('PASS',guides.length,'articles,',count,'link references, JSON-LD, CSV and budget tests');
