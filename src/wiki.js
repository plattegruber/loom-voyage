const order = ['lantern','tithe','carillon','physalia','skate','welder','dredger','argosy','bunker','inspector','test-sled','skiff','liner','astronaut','collimator','thebe'];
const files = import.meta.glob('./content/*.json',{ eager:true, import:'default' });
export const entries = Object.values(files).sort((a,b) =>
  (order.indexOf(a.id)+1 || Infinity) - (order.indexOf(b.id)+1 || Infinity));
export const life = entries.filter(e=>e.section==='life');
export const fleet = entries.filter(e=>e.section!=='life');
export const groups = [...new Set(fleet.map(e=>e.category))];
export const get = id => entries.find(e=>e.id===id);
export const link = e => '/wiki/'+e.id+'/';
export const number = i => String(i).padStart(2,'0');
export const thumb = e => e.thumbnail || e.cover.src;
export const anchor = s => s.kind || s.heading.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
export const gallery = entries.flatMap(e=> [
  ...(e.cover.textOnly ? [] : [{...e.cover, label:e.title}]),
  ...e.sections.filter(s=>s.image).map(s=>({...s.image,label:s.heading})),
  ...(e.studies||[]),
  ...e.plans, ...(e.stages||[]),
  ...(e.concept ? [{src:e.concept,alt:'Thebe above Jupiter',label:'Original concept'}]:[])
].map(image=>({...image,entry:e})));
