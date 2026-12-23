import { cp, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';

await mkdir('dist', { recursive: true });

const copies = [
  ['packages/react/dist/yui-react.umd.js', 'dist/yui-react.js'],
  ['packages/vanilla/yui.js', 'dist/yui.js'],
];

for (const [from, to] of copies) {
  if (!existsSync(from)) {
    console.error(`missing build output: ${from}`);
    process.exit(1);
  }
  await cp(from, to);
  console.log(`${from} -> ${to}`);
}

if (!existsSync('dist/yui.css')) {
  console.error('missing dist/yui.css from the core package');
  process.exit(1);
}
