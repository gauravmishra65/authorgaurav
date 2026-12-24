import { mkdir, writeFile } from 'node:fs/promises';

const fonts = [
  ['cormorant-garamond-normal', 'Cormorant+Garamond:wght@400;500', 'cormorantgaramond'],
  ['cormorant-garamond-italic', 'Cormorant+Garamond:ital,wght@1,400;1,500', 'cormorantgaramond'],
  ['dm-sans-normal', 'DM+Sans:wght@400;500;600', 'dmsans'],
];
await mkdir('public/fonts/licenses', { recursive: true });
const faces = [];
for (const [name, family, directory] of fonts) {
  const res = await fetch(`https://fonts.googleapis.com/css2?family=${family}&display=swap`, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' },
  });
  if (!res.ok) throw new Error(`Font stylesheet: ${res.status}`);
  const css = await res.text();
  const latin = [...css.matchAll(/\/\* latin \*\/\s*(@font-face\s*\{[^}]+\})/g)].map(match => match[1]);
  if (!latin.length) throw new Error(`Latin face missing: ${name}`);
  const files = new Map();
  for (let face of latin) {
    const url = face.match(/url\(([^)]+)\)/)?.[1];
    if (!url) throw new Error('Font URL missing');
    if (!files.has(url)) {
      const filename = `${name}-${files.size}.woff2`;
      const binary = await fetch(url);
      if (!binary.ok) throw new Error(`Font download: ${binary.status}`);
      await writeFile(`public/fonts/${filename}`, Buffer.from(await binary.arrayBuffer()));
      files.set(url, filename);
    }
    face = face.replace(url, `/fonts/${files.get(url)}`);
    faces.push(face);
  }
  const license = await fetch(`https://raw.githubusercontent.com/google/fonts/main/ofl/${directory}/OFL.txt`);
  if (!license.ok) throw new Error(`Font license: ${license.status}`);
  await writeFile(`public/fonts/licenses/${directory}-OFL.txt`, await license.text());
}
await writeFile('src/editorial-fonts.css', '/* Self-hosted Latin subsets from Google Fonts. Licenses: public/fonts/licenses/. */\n' + faces.join('\n\n') + '\n');
console.log('Editorial fonts and their licenses saved locally.');
