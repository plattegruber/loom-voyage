import {entries,link} from '../wiki.js';
import {subjects,assets,subjectUrl,assetUrl} from '../diary.js';
export function GET({site}) {
  const paths = ['/','/wiki/','/blog/','/roadmap/','/gallery/','/films/','/world-rules/','/asset-diary/',
    ...subjects.map(s=>subjectUrl(s.id)),...assets.map(assetUrl),...entries.map(link)];
  const urls = paths.map(p=>'<url><loc>'+new URL(p,site)+'</loc></url>').join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls+'</urlset>',{headers:{'Content-Type':'application/xml'}});
}
