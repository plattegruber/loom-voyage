const $=s=>document.querySelector(s);
const find=$('#find'), input=$('#find input'), results=$('#results'), viewer=$('#viewer');
const entries=JSON.parse(find.dataset.entries);
const normalize=text=>text.toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
function render(){
  const query=normalize(input.value);
  const hits=entries.filter(e=>query.split(' ').every(word=>normalize(e.text).includes(word)))
    .sort((a,b)=>Number(normalize(b.title).includes(query))-Number(normalize(a.title).includes(query)));
  results.replaceChildren();
  for(const e of hits){
    const a=document.createElement('a'),img=new Image(), role=document.createElement('small');
    a.href=e.url;img.src=e.img;img.alt='';role.textContent=e.role;
    a.append(img,e.title,role);results.append(a);
  }
  if(!hits.length)results.textContent='No entries found. Try a name or a ship class.';
  results.scrollTop=0;
}
$('.search').onclick=()=>{input.value='';render();find.showModal();input.focus()};
input.oninput=render;
find.onkeydown=e=>{
  if(e.key==='Enter'&&e.target===input)results.firstElementChild?.click();
  if(!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();
  const links=[input,...results.children];
  links[(links.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)+links.length)%links.length].focus();
};
$('.shuffle').onclick=()=>{
  const choices=entries.filter(e=>e.url!==location.pathname);
  location.href=choices[Math.floor(Math.random()*choices.length)].url;
};
for(const dialog of [find,viewer]){
  dialog.querySelector('.exit').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
}
let current=0,group=[];
const screen=$('.screen'), steps=$('.steps');
function view(a){
  const film=a.hasAttribute('data-film');
  const item=film?document.createElement('video'):new Image();
  if(film){item.controls=true;item.playsInline=true;item.autoplay=true;item.loop=true}
  else item.alt=a.querySelector('img')?.alt||a.dataset.label;
  item.src=a.href;
  screen.replaceChildren(item);
  $('#viewer strong').textContent=a.dataset.label;
  $('#viewer a').href=a.href;
  steps.hidden=film||group.length<2;
  $('.steps span').textContent=(current+1)+' / '+group.length;
  if(!viewer.open)viewer.showModal();
}
for(const a of document.querySelectorAll('[data-photo],[data-film]')){
  a.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    group=[...document.querySelectorAll('[data-photo]')].filter(el=>el.getClientRects().length>0);
    current=group.indexOf(a);view(a);
  };
}
function step(n){if(!steps.hidden){current=(current+n+group.length)%group.length;view(group[current])}}
steps.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>step(i?1:-1));
viewer.onclose=()=>screen.replaceChildren();
document.addEventListener('keydown',e=>{
  if(viewer.open){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}
  else if(!find.open&&(e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key==='k'))){
    e.preventDefault();$('.search').click();
  }
});
