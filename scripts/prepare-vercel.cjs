const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');
const directories = ['css', 'js', 'assets', '.well-known'];
const files = ['index.html', 'workspace.html', 'manifest.json', 'sw.js', 'icon-192.png', 'icon-512.png', 'icon-192-maskable.png', 'icon-512-maskable.png', 'umn-twin-towers.webp'];
const workspaceModules = ['js/firebase.js', 'js/permissions.js'];
const missingWorkspaceModules = workspaceModules.filter(name => !fs.existsSync(path.join(root, name)));

function prepareLanding() {
  const publicFiles = [
    'css/landing.css', 'js/landing.js', 'assets/campus-visit-gen14.webp',
    'icon-192.png', 'umn-twin-towers.webp'
  ];

  for (const name of ['index.html', ...publicFiles]) {
    if (!fs.existsSync(path.join(root, name))) {
      throw new Error(`Missing landing page file: ${name}`);
    }
  }

  fs.rmSync(out, { recursive: true, force: true });
  for (const name of publicFiles) {
    const destination = path.join(out, name);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.copyFileSync(path.join(root, name), destination);
  }

  const landing = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
    .replace(/<a\b[^>]*href="\.\/workspace\.html[^"]*"[^>]*>[\s\S]*?<\/a>/g, '')
    .replace(/<link rel="manifest" href="\.\/manifest\.json">/g, '');
  fs.writeFileSync(path.join(out, 'index.html'), landing);

  const landingScript = fs.readFileSync(path.join(root, 'js/landing.js'), 'utf8')
    .replace(/  const route = [\s\S]*?(?=  const button = )/, '')
    .replace(/^  if \('serviceWorker' in navigator\).*\n/m, '');
  fs.writeFileSync(path.join(out, 'js/landing.js'), landingScript);
  console.log('Campus Visit: landing page ready in dist/. Workspace modules are unavailable.');
}

if (missingWorkspaceModules.length === workspaceModules.length) {
  prepareLanding();
  return;
}

const required = [...files, ...directories, 'css/landing.css', 'css/tailwind.css', 'css/app.css', 'css/modern.css', 'js/landing.js', 'js/main.js', 'js/theme.js', 'js/firebase.js', 'js/permissions.js', 'assets/campus-visit-gen14.webp'];
for (const name of required) {
  if (!fs.existsSync(path.join(root, name))) throw new Error(`Missing deployment file: ${name}. Upload the entire extracted ZIP, including folders.`);
}
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const name of [...directories, ...files]) fs.cpSync(path.join(root, name), path.join(out, name), {recursive: true});
console.log('Campus Visit: static output ready in dist/ (HTML, CSS, JS and assets).');
