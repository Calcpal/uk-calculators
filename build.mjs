/** Bundles src/ into the single files in dist/ that people copy. Run with: npm run build */
import { build } from 'esbuild';
import { readFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync(new URL('package.json', import.meta.url)));
const entries = {
  'calcpal-all': 'src/all.js',
  'calcpal-take-home-pay': 'src/calculators/take-home-pay.js',
  'calcpal-vat': 'src/calculators/vat.js',
  'calcpal-stamp-duty': 'src/calculators/stamp-duty.js',
  'calcpal-selling-fees': 'src/calculators/selling-fees.js',
};
await build({
  entryPoints: entries,
  outdir: 'dist',
  bundle: true,
  minify: true,
  charset: 'utf8',
  format: 'iife',
  target: ['es2021', 'safari15'],
  loader: { '.css': 'text' },
  banner: { js: `/*! CalcPal UK calculators ${version} | MIT licence | https://github.com/Calcpal/uk-calculators */` },
  logLevel: 'info',
});
