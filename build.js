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

console.log(`Build completado: ${totalFiles} archivos copiados a dist/`);
