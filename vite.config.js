import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Cada build genera un service worker con una versión distinta (hash del
// contenido). Así el navegador detecta la actualización solo, sin que la
// usuaria borre el icono ni recargue a mano: el SW nuevo reemplaza la
// caché vieja y la app se recarga una vez (ver src/main.jsx).
function skyServiceWorkerVersion() {
  let root = process.cwd();
  let outDir = 'dist';
  let buildId = 'dev';
  return {
    name: 'sky-service-worker-version',
    apply: 'build',
    configResolved(config) {
      root = config.root;
      outDir = config.build.outDir;
    },
    generateBundle(_options, bundle) {
      const hash = createHash('sha256');
      Object.values(bundle)
        .sort((a, b) => a.fileName.localeCompare(b.fileName))
        .forEach((item) => {
          hash.update(item.fileName);
          hash.update(item.type === 'chunk' ? item.code : String(item.source ?? ''));
        });
      buildId = hash.digest('hex').slice(0, 12);
    },
    closeBundle() {
      const template = readFileSync(resolve(root, 'public/sw.js'), 'utf8');
      const versioned = template.replaceAll('__SKY_BUILD_ID__', buildId);
      writeFileSync(resolve(root, outDir, 'sw.js'), versioned);
    },
  };
}

export default defineConfig({
  plugins: [react(), skyServiceWorkerVersion()],
});
