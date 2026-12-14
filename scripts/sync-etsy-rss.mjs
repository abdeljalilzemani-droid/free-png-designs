// Sync new Etsy listings into catalog.json from the shop RSS feed.
// Usage: node scripts/sync-etsy-rss.mjs [--dry-run]
// RSS only carries the 10 most recent listings, so run it regularly
// (the GitHub Action does this daily and opens a PR when something is new).
import fs from 'node:fs';

const SHOP = 'MMMuseDigital';
const dry = process.argv.includes('--dry-run');
const catalog = JSON.parse(fs.readFileSync('catalog.json', 'utf8'));
const known = new Set(catalog.map(p => String(p.id)));

const res = await fetch(`https://www.etsy.com/shop/${SHOP}/rss`, {
  headers: { 'User-Agent': 'Mozilla/5.0 (compatible; pnglogic-sync/1.0)' }
});
if (!res.ok) { console.error('RSS fetch failed:', res.status); process.exit(1); }
const rss = await res.text();

const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 76).replace(/-+$/, '');

const items = [...rss.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(m => m[1]);
const fresh = [];
for (const item of items) {
  const link = decode((item.match(/<link>(.*?)<\/link>/) || [])[1] || '');
  const id = (link.match(/listing\/(\d+)/) || [])[1];
  if (!id || known.has(id)) continue;
  const title = decode((item.match(/<title>(.*?)<\/title>/) || [])[1] || '')
    .replace(new RegExp(` by ${SHOP}$`), '').trim();
  const descHtml = decode((item.match(/<description>([\s\S]*?)<\/description>/) || [])[1] || '');
  const img = (descHtml.match(/<img src="([^"]+)"/) || [])[1] || '';
  const image = img.replace(/il_\w+/, 'il_fullxfull');
  const text = descHtml
    .replace(/<p class="image">[\s\S]*?<\/p>/, '')
    .replace(/<p class="price">[\s\S]*?<\/p>/, '')
    .replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n').trim();
  fresh.push({
    id, title,
    description: text.slice(0, 4000),
    image,
    path: `/designs/${slug(title)}-${id}`,
    url: `https://www.etsy.com/listing/${id}/${slug(title).slice(0, 50)}`
  });
}

if (!fresh.length) { console.log('Catalog is up to date.'); process.exit(0); }
console.log(`New listings found: ${fresh.length}`);
for (const f of fresh) console.log('-', f.id, f.title.slice(0, 80));
if (dry) process.exit(0);

const updated = [...fresh.reverse(), ...catalog];
fs.writeFileSync('catalog.json', JSON.stringify(updated));
console.log(`catalog.json updated: ${catalog.length} -> ${updated.length} designs`);
console.log('Note: prices for new designs are not in prices.json yet (RSS price is localized); add USD prices manually.');
