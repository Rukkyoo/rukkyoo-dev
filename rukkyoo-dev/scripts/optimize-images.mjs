import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const dir = path.resolve('public');
for (const file of fs.readdirSync(dir)) {
  const src = path.join(dir, file);
  const ext = path.extname(file).toLowerCase();
  if (!['.png', '.gif'].includes(ext) || file === 'art.png') continue;
  const out = path.join(dir, file.replace(/\.(png|gif)$/i, '.webp'));
  const img = sharp(src, { animated: ext === '.gif' });
  const meta = await img.metadata();
  await img
    .resize({ width: Math.min(meta.width ?? 1600, ext === '.gif' ? 480 : 1600), withoutEnlargement: true })
    .webp({ quality: ext === '.gif' ? 60 : 78, effort: 5 })
    .toFile(out);
  const kb = (f) => Math.round(fs.statSync(f).size / 1024);
  console.log(`${file} ${kb(src)} KB -> ${path.basename(out)} ${kb(out)} KB`);
}
