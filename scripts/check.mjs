import {readdirSync,readFileSync,statSync,existsSync} from 'node:fs';
import {join,sep} from 'node:path';
const files=readdirSync('dist',{recursive:true}).map(f=>f.split(sep).join('/'));
const pages=files.filter(f=>f.endsWith('.html'));
if(!pages.includes('index.html'))throw Error('Missing home page');
const problems=[];
const html=new Map(pages.map(p=>[p,readFileSync(join('dist',p),'utf8')]));
for(const file of files){
  if(statSync(join('dist',file)).size>=25*1024*1024)problems.push('Oversize file '+file);
}
for(const [page,text] of html){
  const ids=[...text.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  if(ids.length!==new Set(ids).size)problems.push('Duplicate id in '+page);
  for(const [,raw] of text.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)){
    const url=new URL(raw,'https://loom.voyage/'+page);
    if(url.origin!=='https://loom.voyage')continue;
    const name=decodeURIComponent(url.pathname.slice(1))+(url.pathname.endsWith('/')?'index.html':'');
    if(!files.includes(name)||!existsSync(join('dist',name)))problems.push(page+' → '+raw);
    else if(url.hash&&html.has(name)&&!html.get(name).includes('id="'+url.hash.slice(1)+'"'))problems.push(page+' → '+raw);
  }
}
if(problems.length)throw Error(problems.join('\n'));
console.log('Verified '+pages.length+' HTML pages, local links, fragments, media and asset sizes.');
