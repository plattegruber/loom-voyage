import assets from './asset-diary.json';
import {get} from './wiki.js';

export {assets};
export const subjectUrl = id => `/asset-diary/${id}/`;
export const assetUrl = asset => subjectUrl(asset.entry) + asset.slug + '/';
export const photo = (asset,stage) => `/media/asset-diary/${asset.id}/${stage.id}.webp`;
export const componentPlan = entry => entry.sections.find(s=>s.kind==='design-notes' && s.groups);
export const inProgress = plan => plan.groups.flatMap(g=>g.parts).filter(p=>p.status==='In progress').length;

export const universal = [
  ['Make the job visible', 'Start with the shapes that tell us what a machine does. Leave a gap around a moving part or an open frame around a tank so its outline survives at a distance.'],
  ['Give the crew a way in', 'Trace a route from the docking point to the part that needs servicing. A handhold beside a hatch gives the eye a familiar measure of scale.'],
  ['Let use leave a trace', 'Follow the crew’s hands and tools. A latch can shine where gloves touch it while the paint under its guard stays intact. A replacement panel can tell the story of a repair.']
];

const rules = {
  argosy: [
    ['Keep optical surfaces pristine', 'The crew meticulously maintains the lasers and gold plating. Keep lenses clear and reflections sharp across the gold. Let exposed housings and access panels show their age.'],
    ['Weather ceramic more than metal', 'Let the ivory coating fade to mill grey in broad, uneven patches. Keep adjacent metalwork cleaner, with small chips around fasteners and polished edges where gloves or tools make contact.'],
    ['Give each colour a job', 'Use warm ivory for ceramic panels and dark grey for structural metal. Pick out service areas in muted teal, keep copper accents narrow and save bright orange for controls the crew can grab.'],
    ['Let markings show their age', 'Fade the navy Argosy mark along with the paint beneath it. Keep service labels, inspection stickers and hazard symbols sharper so a crew member can still read them up close.']
  ]
};

export const subjects = [...new Set(assets.map(a=>a.entry))].map(id=>{
  const entry = get(id);
  if (!entry || !rules[id]?.length) throw new Error('Missing diary subject or style rules for '+id);
  return {...entry, rules:rules[id], components:assets.filter(a=>a.entry===id)};
});
