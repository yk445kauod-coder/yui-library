#!/usr/bin/env node
import { SPECS, GROUPS, buildCatalog } from './index.mjs';
import { buildAll } from './build.mjs';

const command = process.argv[2] || 'build';

function stats() {
  const { entries, errors } = buildCatalog(SPECS);
  const byGroup = new Map();
  for (const entry of entries) byGroup.set(entry.group, (byGroup.get(entry.group) || 0) + 1);
  console.log('components  ' + SPECS.length);
  console.log('variants    ' + entries.length);
  for (const group of GROUPS) {
    const count = byGroup.get(group) || 0;
    const names = SPECS.filter((s) => s.group === group).map((s) => s.name);
    console.log('  ' + group.padEnd(11) + String(count).padStart(5) + '   ' + names.join(', '));
  }
  return errors;
}

if (command === 'check') {
  const errors = stats();
  if (errors.length) {
    console.error('\nspec errors:');
    for (const error of errors) console.error('  ' + error);
    process.exit(1);
  }
  console.log('\nall specs valid');
} else if (command === 'stats') {
  stats();
} else if (command === 'build') {
  const result = await buildAll();
  console.log('built ' + result.components + ' components, ' + result.entries + ' variants');
  console.log('  dist/yui.css        ' + result.css.length + ' bytes');
  console.log('  dist/yui.js         vanilla renderer');
  console.log('  dist/yui-react.js   React components');
  console.log('  dist/catalog.json   every variant with its markup');
  console.log('  dist/gallery.html   static gallery of all of them');
} else {
  console.error('usage: yui <build|check|stats>');
  process.exit(1);
}
