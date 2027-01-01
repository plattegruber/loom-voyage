import assets from './asset-diary.json';
import {get} from './wiki.js';

export {assets};
export const subjectUrl = id => `/asset-diary/${id}/`;
export const assetUrl = asset => subjectUrl(asset.entry) + asset.slug + '/';
export const photo = (asset,stage) => `/media/asset-diary/${asset.previousId ?? asset.id}/${stage.id}.webp`;
export const movedStages = Object.fromEntries(assets.filter(a=>a.previousId).flatMap(a=>
  a.approvals.map(stage=>[a.previousId+'-'+stage.id,assetUrl(a)+'#'+a.id+'-'+stage.id])
));
export const componentPlan = entry => entry.sections.find(s=>s.kind==='design-notes' && s.groups);
export const inProgress = plan => plan.groups.flatMap(g=>g.parts).filter(p=>p.status==='In progress').length;

export const universal = [
  ['Review every asset', 'Start every Loom asset in Loom Asset Studio. A temporary bay, a lifting fixture and a row of supports generated in Unreal get the same review as the ship beside them. Check each one in place and in motion.'],
  ['Make the job visible', 'Start with the shapes that tell us what a machine does. Leave a gap around a moving part or an open frame around a tank so its outline survives at a distance.'],
  ['Show how parts meet', 'Follow a brace into its seat or a pipe into its fitting. Show what holds the pieces together. Leave room to withdraw a pin, turn a tool or slide a moving part past its neighbour.'],
  ['Give the crew a way in', 'Trace a route from the docking point to the part that needs servicing. A handhold beside a hatch gives the eye a familiar measure of scale.'],
  ['Let use leave a trace', 'Follow the crew’s hands and tools. A latch can shine where gloves touch it while the paint under its guard stays intact. A replacement panel can tell the story of a repair.']
];

const rules = {
  dredger: [
    ['Protect the mirrors', 'Let the sail take its colour from the sky and Jupiter. Check the reflection both across the spread wing and along one strip as it clears its guides.'],
    ['Show the years outside', 'Compare each exposed cover and pod with the surfaces under its clamps. Keep old paint in sheltered seams and polished metal where moving parts touch.']
  ],
  skiff: [
    ['Keep the courier recognisable', 'Preserve the short barrel, open red cage and long, thin solar fin. Keep the space above the saddle clear so the empty courier has a distinct outline.'],
    ['Follow one cylinder', 'Leave the middle of the pod visible between the gold catches. Show the receiving jaws take hold before the fingers swing clear.']
  ],
  collimator: [
    ['Frame the magnet', 'Leave daylight between the lattice and the coil at the open end. Keep the outline of the winding clear of pipework and handrails when viewed along the ring.'],
    ['Carry the services through', 'Follow a cold line or a power rail across the joint between bays. Give it a visible connection, a support on each side and room for the crew to reach the fitting.'],
    ['Light the work face first', 'Keep the occupied camp and its access route legible against the dark rim. The windows of a permanent district stay dark until its ring closes.']
  ],
  'drone-thruster': [
    ['Show who holds the load', 'Keep the contact face visible as it meets a case or a tank. Leave enough light behind the joint to see the gap close and open again.'],
    ['Distinguish approach from lift', 'Keep the main nozzle dark on approach. Once the shoe locks, the small jets stay dark through the lift and the handoff.']
  ],
  argosy: [
    ['Keep optical surfaces pristine', 'The crew meticulously maintains the lasers and gold plating. Keep lenses clear and reflections sharp across the gold. Let exposed housings and access panels show their age.'],
    ['Weather ceramic more than metal', 'Let the ivory coating fade to mill grey in broad, uneven patches. Keep adjacent metalwork cleaner, with small chips around fasteners and polished edges where gloves or tools make contact.'],
    ['Let the surface beneath the paint show', 'Where enamel wears through to steel, change the sheen along with the colour. Let a repair stop at the seam of the replaced plate. Keep deposits around seals separate from paint loss.'],
    ['Give each colour a job', 'Use warm ivory for ceramic panels and dark grey for structural metal. Pick out service areas in muted teal, keep copper accents narrow and save bright orange for controls the crew can grab.'],
    ['Let markings show their age', 'Fade the navy Argosy mark along with the paint beneath it. Keep service labels, inspection stickers and hazard symbols sharper so a crew member can still read them up close.']
  ]
};

const planned = Object.keys(rules).filter(id=>get(id) && componentPlan(get(id)));
export const subjects = [...new Set([...assets.map(a=>a.entry), ...planned])].map(id=>{
  const entry = get(id);
  if (!entry || !rules[id]?.length) throw new Error('Missing diary subject or style rules for '+id);
  return {...entry, rules:rules[id], components:assets.filter(a=>a.entry===id)};
});
