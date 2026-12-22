// Compilación de producción: empaqueta y minifica JS y CSS en sitios/estudio-rivera/ (la demostración
// que se publica con Mara Code) y copia imágenes y tipografías.
// El visor 3D (con Three.js) queda en un fragmento aparte que solo se descarga al abrir una vista 3D.
//   node tools/build.mjs
import { build } from 'esbuild';
import { cp, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, constants as zlibConstants, gzipSync } from 'node:zlib';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, '..', '..', 'sitios', 'estudio-rivera');
const toUrl = (p) => p.split('\\').join('/');

// "three" y "three/addons/…" se resuelven con las mismas copias de vendor/ que usa el sitio sin compilar
const vendorThree = {
  name: 'vendor-three',
  setup(b) {
    b.onResolve({ filter: /^three(\/addons\/.+)?$/ }, ({ path }) => ({
      path: join(root, 'vendor', 'three', path === 'three' ? 'three.module.js' : path.slice('three/'.length)),
    }));
  },
};

// solo se borra lo que este programa genera
for (const old of ['js', 'css', 'assets']) await rm(join(dist, old), { recursive: true, force: true });

const js = await build({
  absWorkingDir: root,
  entryPoints: ['js/main.js'],
  outdir: join(dist, 'js'),
  entryNames: '[name]-[hash]',
  chunkNames: 'chunks/[name]-[hash]',
  bundle: true,
  splitting: true,
  treeShaking: true,
  drop: ['debugger'],
  format: 'esm',
  target: 'es2020',
  minify: true,
  legalComments: 'eof',
  plugins: [vendorThree],
  metafile: true,
  logLevel: 'warning',
});

const css = await build({
  absWorkingDir: root,
  entryPoints: ['css/main.css'],
  outdir: join(dist, 'css'),
  entryNames: '[name]-[hash]',
  bundle: true,
  minify: true,
  external: ['*.woff2'], // las tipografías se copian tal cual a dist/assets
  metafile: true,
  logLevel: 'warning',
});

const outputFor = (result, entry) => {
  const found = Object.entries(result.metafile.outputs).find(([, o]) => o.entryPoint === entry);
  if (!found) throw new Error(`No se generó la salida de ${entry}`);
  return toUrl(relative(dist, join(root, found[0])));
};
const jsEntry = Object.entries(js.metafile.outputs).find(([, o]) => o.entryPoint === 'js/main.js');
if (!jsEntry) throw new Error('No se generó la salida de js/main.js');
const jsOut = toUrl(relative(dist, join(root, jsEntry[0])));
const cssOut = outputFor(css, 'css/main.css');

// Precarga solo los fragmentos importados estáticamente por main.js (no los lazy chunks como Three.js)
const staticPreloads = [
  jsOut,
  ...(jsEntry[1].imports || [])
    .filter((imp) => imp.kind === 'import-statement' && !imp.external)
    .map((imp) => toUrl(relative(dist, join(root, imp.path)))),
];
const preloadTags = staticPreloads.map((href) => `    <link rel="modulepreload" href="${href}" />`).join('\n');

// index.html: sin import map (Three.js ya va empaquetado), con modulepreload y nombres con hash
let html = await readFile(join(root, 'index.html'), 'utf8');
html = html
  .replace(/\s*<script type="importmap">[\s\S]*?<\/script>/, '')
  .replace('href="css/main.css"', `href="${cssOut}"`)
  .replace('<script type="module" src="js/main.js"></script>', `${preloadTags}\n    <script type="module" src="${jsOut}"></script>`);
if (html.includes('importmap') || !html.includes(jsOut) || !html.includes(cssOut)) {
  throw new Error('No se pudieron reescribir las referencias de index.html');
}
await writeFile(join(dist, 'index.html'), html);

// los .jpg son los originales de las fotos: al sitio van sus versiones .webp
await cp(join(root, 'assets'), join(dist, 'assets'), { recursive: true, filter: (src) => !src.endsWith('.jpg') });
await cp(join(root, 'manifest.webmanifest'), join(dist, 'manifest.webmanifest'));

// Resumen de tamaños (raw · gzip · brotli)
async function list(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await list(p)));
    else out.push(p);
  }
  return out;
}
const kb = (n) => `${(n / 1024).toFixed(1)} KB`.padStart(10);
let total = 0;
console.log('\nsitios/estudio-rivera/');
for (const file of (await list(dist)).sort()) {
  const { size } = await stat(file);
  total += size;
  const compressible = /\.(js|css|html|svg|txt|xml|webmanifest|json)$/.test(file);
  let extra = '';
  if (compressible) {
    const buf = await readFile(file);
    const gz = gzipSync(buf, { level: 9 }).length;
    const br = brotliCompressSync(buf, { params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 6 } }).length;
    extra = ` · gzip ${kb(gz).trim()} · br ${kb(br).trim()}`;
  }
  console.log(`  ${toUrl(relative(dist, file)).padEnd(46)}${kb(size)}${extra}`);
}
console.log(`  ${'total'.padEnd(46)}${kb(total)}\n`);
