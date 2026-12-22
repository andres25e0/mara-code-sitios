// Copia Three.js y las tipografías desde node_modules a carpetas locales del sitio.
// El sitio funciona después sin npm ni servicios externos.
//   node tools/vendor.mjs
import { mkdir, copyFile, readFile, writeFile, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transform } from 'esbuild';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const nm = (p) => join(root, 'node_modules', p);

async function copy(from, to) {
  await mkdir(dirname(to), { recursive: true });
  await copyFile(from, to);
}

async function minifyModule(from, to) {
  const source = await readFile(from, 'utf8');
  const out = await transform(source, { minify: true, format: 'esm', target: 'es2020', legalComments: 'inline' });
  await mkdir(dirname(to), { recursive: true });
  await writeFile(to, out.code);
}

const vendor = join(root, 'vendor', 'three');
await rm(vendor, { recursive: true, force: true });

// Núcleo de Three.js (minificado, conserva los nombres de archivo para que los imports internos sigan funcionando)
await minifyModule(nm('three/build/three.module.js'), join(vendor, 'three.module.js'));
await minifyModule(nm('three/build/three.core.js'), join(vendor, 'three.core.js'));
await copy(nm('three/LICENSE'), join(vendor, 'LICENSE'));

// Complementos usados por el visor
for (const addon of [
  'controls/OrbitControls.js',
  'utils/BufferGeometryUtils.js',
  'environments/RoomEnvironment.js',
  'objects/Reflector.js',
]) {
  await minifyModule(nm(`three/examples/jsm/${addon}`), join(vendor, 'addons', addon));
}

// Tipografías (subconjunto latino: cubre español completo)
const fonts = join(root, 'assets', 'fonts');
await rm(fonts, { recursive: true, force: true });
await mkdir(fonts, { recursive: true });
await copy(nm('@fontsource-variable/google-sans-flex/files/google-sans-flex-latin-opsz-normal.woff2'), join(fonts, 'google-sans-flex.woff2'));
await copy(nm('@fontsource-variable/google-sans-code/files/google-sans-code-latin-wght-normal.woff2'), join(fonts, 'google-sans-code.woff2'));
await copy(nm('@fontsource-variable/google-sans-flex/LICENSE'), join(fonts, 'LICENSE-google-sans-flex.txt')).catch(() => {});
await copy(nm('@fontsource-variable/google-sans-code/LICENSE'), join(fonts, 'LICENSE-google-sans-code.txt')).catch(() => {});

const pkg = JSON.parse(await readFile(nm('three/package.json'), 'utf8'));
console.log(`Three.js ${pkg.version} y tipografías Google Sans copiados.`);
