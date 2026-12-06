import {readFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const origin='https://editgifonline.com';
const routes=['','compress-gif','crop-resize-gif','gif-speed-loop','transparent-gif','split-gif-frames','about','contact','privacy','terms','cookies'];
const sitemap=readFileSync('out/sitemap.xml','utf8');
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
 assert(html.includes('rel="canonical"') && html.includes('href="'+url+'"'),'Canonical: '+route);
 assert(html.includes('name="description"'),'Description: '+route);
 assert(sitemap.includes('<loc>'+url+'</loc>'),'Sitemap: '+route);
}
assert(existsSync('out/brand-mark.svg'),'Brand mark missing');
assert(existsSync('out/robots.txt'),'Robots missing');
console.log('Static export checks passed for '+routes.length+' routes.');
