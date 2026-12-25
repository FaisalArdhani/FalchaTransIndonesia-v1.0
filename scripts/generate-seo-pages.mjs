import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_URL = 'https://falcha-trans.com';
const DIST_DIR = fileURLToPath(new URL('../dist/', import.meta.url));
const ASSETS_DIR = join(DIST_DIR, 'assets');
const indexPath = join(DIST_DIR, 'index.html');
const indexHtml = await readFile(indexPath, 'utf8');
const files = await readdir(ASSETS_DIR);
const heroImage = files.find((file) => /^hero-car-.+\.(webp|png|jpe?g)$/i.test(file));
const heroImageUrl = heroImage ? `${SITE_URL}/assets/${encodeURIComponent(heroImage)}` : undefined;

function setMeta(html, key, value, attribute = 'property') {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const tag = `<meta ${attribute}="${key}" content="${value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')}" />`;
  const pattern = new RegExp(`<meta\\s+${attribute}="${escapedKey}"\\s+content="[^"]*"\\s*\\/?\\s*>`, 'i');
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function setTitle(html, title) {
  return html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title.replaceAll('&', '&amp;')}</title>`);
}

function addSocialImage(html, imageUrl, alt) {
  if (!imageUrl) return html;
  let result = setMeta(html, 'og:image', imageUrl);
  result = setMeta(result, 'og:image:alt', alt);
  result = setMeta(result, 'twitter:card', 'summary_large_image', 'name');
  return setMeta(result, 'twitter:image', imageUrl, 'name');
}

const catalogTitle = 'Katalog Mobil Rental + Driver | Falcha Trans Indonesia';
const catalogDescription = 'Lihat pilihan mobil rental Falcha Trans Indonesia untuk Tangerang dan Jabodetabek. Bandingkan kategori, kapasitas, dan harga sewa dengan driver.';
let catalogHtml = setTitle(indexHtml, catalogTitle);
catalogHtml = setMeta(catalogHtml, 'description', catalogDescription, 'name');
catalogHtml = setMeta(catalogHtml, 'og:title', catalogTitle);
catalogHtml = setMeta(catalogHtml, 'og:description', catalogDescription);
catalogHtml = setMeta(catalogHtml, 'og:url', `${SITE_URL}/katalog`);
catalogHtml = setMeta(catalogHtml, 'twitter:title', catalogTitle, 'name');
catalogHtml = setMeta(catalogHtml, 'twitter:description', catalogDescription, 'name');
catalogHtml = catalogHtml.replace(
  /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?\s*>/i,
  `<link rel="canonical" href="${SITE_URL}/katalog" />`,
);
catalogHtml = addSocialImage(catalogHtml, heroImageUrl, 'Pilihan mobil rental Falcha Trans Indonesia');

const catalogDir = join(DIST_DIR, 'katalog');
await mkdir(catalogDir, { recursive: true });
await writeFile(join(catalogDir, 'index.html'), catalogHtml);

const homeHtml = addSocialImage(indexHtml, heroImageUrl, 'Falcha Trans Indonesia - layanan rental mobil');
await writeFile(indexPath, homeHtml);

console.log('Generated static SEO metadata for / and /katalog.');
