import assets from './asset-diary.json';
import {get} from './wiki.js';

export {assets};
export const subjectUrl = id => `/asset-diary/${id}/`;
export const assetUrl = asset => subjectUrl(asset.entry) + asset.slug + '/';
export const photo = (asset,stage) => `/media/asset-diary/${asset.id}/${stage.id}.webp`;

export const universal = [
  ['Make the job visible', 'Start with the shapes that tell us what a machine does. Leave a gap around a moving part or an open frame around a tank so its outline survives at a distance.'],
  ['Give the crew a way in', 'Trace a route from the docking point to the part that needs servicing. A handhold beside a hatch gives the eye a familiar measure of scale.'],
  ['Let use leave a trace', 'Follow the crew’s hands and tools. A latch can shine where gloves touch it while the paint under its guard stays intact. A replacement panel can tell the story of a repair.']
];

const rules = {
  argosy: [
    ['Keep the Bow open', 'Leave dark gaps between the gold projector faces. From across the quay, each bank should catch the light in turn as it tilts.'],
    ['Hang the stores in rows', 'Keep the two rows of large spheres visible below the refinery. Tuck the four smaller reserves into the gaps and leave daylight between the curved seats and their braces.'],
    ['Use colour to find the fittings', 'Run a teal belt and a fine copper line around the ivory shell. Leave room above the belt for the faded navy mark. Put the strongest accents where the crew needs to find a handle or a service panel.']
  ]
};

export const subjects = [...new Set(assets.map(a=>a.entry))].map(id=>{
  const entry = get(id);
  if (!entry || !rules[id]?.length) throw new Error('Missing diary subject or style rules for '+id);
  return {...entry, rules:rules[id], components:assets.filter(a=>a.entry===id)};
});
