/**
 * IndexNow - deploy ke baad changed URLs Bing/Yandex/etc. ko turant batata hai.
 * Use:  node scripts/indexnow.mjs            (dist/sitemap.xml ke saare URLs bhejta hai)
 *       node scripts/indexnow.mjs --live     (live https://weblaunchpro.in/sitemap.xml se padhta hai)
 * Pehle public/<KEY>.txt site root par deploy ho chuki honi chahiye.
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'weblaunchpro.in';
const KEY = fs.readdirSync(path.resolve('public')).find(f => /^[a-f0-9]{32}\.txt$/.test(f))?.replace('.txt', '');
if (!KEY) { console.error('public/ me IndexNow key file (<key>.txt) nahi mili'); process.exit(1); }

const live = process.argv.includes('--live');
const xml = live
  ? await (await fetch(`https://${HOST}/sitemap.xml`)).text()
  : fs.readFileSync(path.resolve('dist/sitemap.xml'), 'utf8');

const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());
if (!urlList.length) { console.error('Sitemap me koi URL nahi mila'); process.exit(1); }

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList })
});
console.log(`IndexNow: ${urlList.length} URLs submit hue -> HTTP ${res.status} (200/202 = OK)`);
