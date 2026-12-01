// stamp.mjs — stamps site.config.mjs onto the engine -> dist/<slug>/index.html
import config from './site.config.mjs';
import { page as spine } from './templates/spine.mjs';
import { page as cursor } from './templates/cursor.mjs';
import { page as service } from './templates/service.mjs';
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
const c = { ...config, img: true };
mkdirSync(`dist/${c.slug}`, { recursive: true });
const tpl = c.template === 'service' ? service : c.style === 'C' ? cursor : spine;
writeFileSync(`dist/${c.slug}/index.html`, tpl(c));
// engine lives INSIDE the site folder so dist/<slug>/ is fully self-contained and deploys as-is
mkdirSync(`dist/${c.slug}/_shared`, { recursive: true });
copyFileSync('engine/premium2.css', `dist/${c.slug}/_shared/premium2.css`);
copyFileSync('engine/premium2.js', `dist/${c.slug}/_shared/premium2.js`);
if (c.template === 'service') {
  mkdirSync(`dist/${c.slug}/_site`, { recursive: true });
  for (const f of ['site.css', 'site.js', 'loader.js']) copyFileSync(`templates/service/${f}`, `dist/${c.slug}/_site/${f}`);
}
console.log(`stamped dist/${c.slug}/index.html`);
