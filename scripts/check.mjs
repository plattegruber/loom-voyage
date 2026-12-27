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
// Every active plan belongs in both the fleet article and the subject diary.
for(const file of readdirSync('src/content').filter(f=>f.endsWith('.json'))){
  const entry=JSON.parse(readFileSync(join('src/content',file),'utf8'));
  const plan=entry.sections?.find(s=>s.kind==='design-notes' && s.groups);
  if(!plan)continue;
  const parts=plan.groups.flatMap(g=>g.parts);
  const diary='asset-diary/'+entry.id+'/';
  for(const route of [diary,'wiki/'+entry.id+'/']){
    const body=html.get(route+'index.html')||'';
    const rows=[...body.matchAll(/<summary\b[^>]*>(.*?)<\/summary>/gs)].map(m=>m[1].replace(/<[^>]+>/g,'').replace(/\s+/g,''));
    if(!body.includes('id="components"'))problems.push('Missing plan in '+route);
    for(const part of parts){
      if(!part.status||!part.task||!rows.includes((part.name+part.status).replace(/\s+/g,'')))problems.push(route+' missing '+part.name);
    }
  }
  for(const [page,body] of html){
    if(page.startsWith(diary)&&page!==diary+'index.html'&&!body.includes('href="/'+diary+'#components"'))problems.push('Missing component plan link in '+page);
  }
}
if(problems.length)throw Error(problems.join('\n'));
console.log('Verified '+pages.length+' HTML pages, local links, fragments, media and asset sizes.');
