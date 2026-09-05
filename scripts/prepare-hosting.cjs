const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const target = path.join(root, '.firebase-public');
fs.mkdirSync(target, { recursive: true });
for (const file of ['index.html', 'logo.png', 'manifest.json', 'sw.js', 'version.json']) {
  fs.copyFileSync(path.join(root, file), path.join(target, file));
}
