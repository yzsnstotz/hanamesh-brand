import {build} from 'esbuild';
import semver from 'semver';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

const root = new URL('../', import.meta.url);
const locales = new URL('packages/hanamesh-brand-locales/', root);
const manifest = JSON.parse(await readFile(new URL('package.json', locales), 'utf8'));
if (manifest.name !== '@hanamesh/brand-locales' || semver.valid(manifest.version) !== manifest.version) {
  throw Error('Invalid independent Brand locale package identity');
}

await build({
  entryPoints: [fileURLToPath(new URL('client.mjs', locales))],
  outfile: fileURLToPath(new URL('lib/client.js', locales)),
  bundle: true,
  platform: 'browser',
  format: 'cjs',
  target: 'es2022',
  minifySyntax: true,
  banner: {js: `window.__ModuleLoader__.load({id:${JSON.stringify(manifest.name)},factory:(require)=>{var module={exports:{}};var exports=module.exports;`},
  footer: {js: 'return module.exports;}});'},
});
