const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');
const directories = ['css', 'js', 'assets', '.well-known'];
const files = ['index.html', 'workspace.html', 'manifest.json', 'sw.js', 'icon-192.png', 'icon-512.png', 'icon-192-maskable.png', 'icon-512-maskable.png', 'umn-twin-towers.webp'];
const required = [...files, ...directories, 'css/landing.css', 'css/tailwind.css', 'css/app.css', 'css/modern.css', 'js/landing.js', 'js/main.js', 'js/theme.js', 'js/firebase.js', 'js/workspace-config.js', 'js/permissions.js', 'assets/campus-visit-gen14.webp'];
for (const name of required) {
  if (!fs.existsSync(path.join(root, name))) throw new Error(`Missing deployment file: ${name}. Upload the entire extracted ZIP, including folders.`);
}
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const name of [...directories, ...files]) fs.cpSync(path.join(root, name), path.join(out, name), {recursive: true});
console.log('Campus Visit: static output ready in dist/ (HTML, CSS, JS and assets).');
