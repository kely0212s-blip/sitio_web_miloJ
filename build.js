const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return 0;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    let count = 0;
    for (const entry of fs.readdirSync(src)) {
      count += copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
    return count;
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
    return 1;
  }
}

// Limpiar dist/ anterior
if (fs.existsSync(DIST)) {
  fs.rmSync(DIST, { recursive: true, force: true });
}
fs.mkdirSync(DIST, { recursive: true });

// Copiar archivos estáticos de producción
let totalFiles = 0;
totalFiles += copyRecursive(path.join(ROOT, 'index.html'), path.join(DIST, 'index.html'));
totalFiles += copyRecursive(path.join(ROOT, 'css'), path.join(DIST, 'css'));
totalFiles += copyRecursive(path.join(ROOT, 'js'), path.join(DIST, 'js'));
totalFiles += copyRecursive(path.join(ROOT, 'assets'), path.join(DIST, 'assets'));
totalFiles += copyRecursive(path.join(ROOT, 'manifest.json'), path.join(DIST, 'manifest.json'));
totalFiles += copyRecursive(path.join(ROOT, 'service-worker.js'), path.join(DIST, 'service-worker.js'));
totalFiles += copyRecursive(path.join(ROOT, 'icon-192.png'), path.join(DIST, 'icon-192.png'));
totalFiles += copyRecursive(path.join(ROOT, 'icon-512.png'), path.join(DIST, 'icon-512.png'));
// Verificar que los archivos críticos existan dentro de dist/
const required = [
  'manifest.json',
  'service-worker.js', 
  'icon-192.png',
  'icon-512.png',
  'index.html',
  'css/main.css',
  'css/cursor.css',
  'css/neumorphic-player.css',
  'css/karaoke-flip.css',
  'css/arcade.css',
  'js/app.js',
  'js/player.js',
  'js/mascot.js',
  'js/cursor.js',
  'js/sound-effects.js',
  'js/arcade.js',
  'js/data/songs.js',
  'js/data/news.js',
  'js/data/trivia.js',
  'assets/images/favicon-snoopy-111.svg',
  'assets/images/milo-crown-logo.svg',
  'assets/images/mini-milo-j.svg',
  'assets/images/trivia-banner.svg',
  'assets/images/construction-banner.svg'
];
const missing = required.filter(rel => !fs.existsSync(path.join(DIST, rel)));
if (missing.length > 0) {
  console.error('Error en build: faltan archivos críticos en dist/:', missing);
  process.exit(1);
}

console.log(`Build completado: ${totalFiles} archivos copiados y verificados en dist/`);
