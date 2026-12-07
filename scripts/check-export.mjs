import {readFileSync,existsSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const origin='https://editgifonline.com';
const sitemap=readFileSync('out/sitemap.xml','utf8');
const routes=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([,loc])=>{
 const url=new URL(loc);
 assert.equal(url.origin,origin,'Sitemap origin');
 assert(url.pathname.endsWith('/'),'Sitemap uses trailing slashes');
 return url.pathname.slice(1,-1);
});
assert.equal(routes.length,new Set(routes).size,'Duplicate sitemap entry');
for(const route of ['','compress-gif','crop-resize-gif','gif-speed-loop','transparent-gif','split-gif-frames','about','contact','privacy','terms','cookies','guides']){
 assert(routes.includes(route),'Missing sitemap entry: '+route);
}
assert.equal(routes.filter(route=>route.startsWith('guides/')).length,readdirSync('content/guides').filter(file=>file.endsWith('.md')).length,'Missing guides');
const titles=new Set();
for(const route of routes){
 const file='out/'+(route?route+'/':'')+'index.html';
 const html=readFileSync(file,'utf8');
 const url=origin+'/'+(route?route+'/':'');
 const title=html.match(/<title>(.*?)<\/title>/s)?.[1];
 assert(title, 'Missing title: '+route);
 assert(!titles.has(title), 'Duplicate title: '+route);
 titles.add(title);
 assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length,1,'H1 count: '+route);
 assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1],url,'Canonical: '+route);
 assert(html.includes('name="description"'),'Description: '+route);
 assert(html.includes('All rights reserved.'),'Footer copyright: '+route);
 for(const [,path] of html.matchAll(/<a [^>]*href="(\/[^"#]*)"/g)){
  assert(existsSync('out'+path+(path.endsWith('/')?'index.html':'')),'Broken internal link on '+route+': '+path);
 }
 if(route.startsWith('guides/')){
  const schemas=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].flatMap(([,json])=>JSON.parse(json));
  for(const type of ['Article','BreadcrumbList']) assert(schemas.some(item=>item['@type']===type),type+': '+route);
  assert(html.includes('property="og:type" content="article"'),'Open Graph article: '+route);
  const images=[...html.matchAll(/<img [^>]*src="(\/guides\/[^"]+\.webp)"/g)];
  assert.equal(images.length,2,'Guide images: '+route);
  for(const [,path] of images) assert(existsSync('out'+path),'Missing image: '+path);
 }
}
assert(existsSync('out/brand-mark.svg'),'Brand mark missing');
assert(readFileSync('out/robots.txt','utf8').includes('Sitemap: '+origin+'/sitemap.xml'),'Robots sitemap missing');
console.log('Static export checks passed for '+routes.length+' routes.');
