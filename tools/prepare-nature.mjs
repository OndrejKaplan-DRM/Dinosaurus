import { loadSource } from './nature-source.mjs';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
// Originály jsou na větvi archiv-2.7.1 (git worktree add ../dinos-archiv archiv-2.7.1); jiné místo: proměnná ORIG.
const orig = new URL((process.env.ORIG || '../dinos-archiv').replace(/\/?$/, '/'), new URL('../', import.meta.url));
const input = new URL('asset_sources/selection.json', orig),
  list = JSON.parse(await readFile(input)),
  manifest = [];
await mkdir('public/nature', { recursive: true });
for (const a of list) {
  console.log('Preparing', a.id);
  const { root, clips, size } = await loadSource({ ...a, source: fileURLToPath(new URL(a.source, input)) }),
    keep = clips.filter((c) => /idle|walk|flying|jump/i.test(c.name)),
    glb = await new GLTFExporter().parseAsync(root, { binary: true, animations: keep, maxTextureSize: 512, onlyVisible: true });
  await writeFile('public/nature/' + a.id + '.glb', Buffer.from(glb));
  manifest.push({ ...a, source: undefined, size, clips: keep.map((c) => ({ name: c.name, duration: c.duration })), bytes: glb.byteLength });
}
if (manifest.length !== 43) throw Error('Expected all 43 models');
await writeFile('public/nature/manifest.json', JSON.stringify(manifest, null, 2));
console.log('Finished', manifest.length);
