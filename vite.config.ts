import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const VIRTUAL_MODELS_ID = 'virtual:models-manifest';
const RESOLVED_VIRTUAL_MODELS_ID = '\0' + VIRTUAL_MODELS_ID;

function modelsManifestPlugin(): Plugin {
  const modelsDir = path.resolve(__dirname, 'public/models');

  const scanAssets = () => {
    let garagePath: string | null = null;
    let carFiles: string[] = [];

    if (fs.existsSync(modelsDir)) {
      const entries = fs
        .readdirSync(modelsDir, { withFileTypes: true })
        .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.glb'))
        .map((entry) => entry.name)
        .sort((a, b) => a.localeCompare(b));

      const garageFile =
        entries.find((name) => /garage|showroom|hangar/i.test(name)) ?? null;
      garagePath = garageFile ? `/models/${garageFile}` : null;
      carFiles = entries
        .filter((name) => name !== garageFile)
        .map((name) => `/models/${name}`);
    }

    return {
      garagePath,
      carFiles,
    };
  };

  return {
    name: 'models-manifest-plugin',
    resolveId(id) {
      if (id === VIRTUAL_MODELS_ID) {
        return RESOLVED_VIRTUAL_MODELS_ID;
      }
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_MODELS_ID) {
        const manifest = scanAssets();
        return `export const garagePath = ${JSON.stringify(manifest.garagePath)};\nexport const carFiles = ${JSON.stringify(manifest.carFiles)};\nexport default ${JSON.stringify(manifest)};`;
      }
    },
    configureServer(server) {
      server.watcher.add(modelsDir);
      const invalidate = (filePath: string) => {
        if (filePath.startsWith(modelsDir) && filePath.toLowerCase().endsWith('.glb')) {
          const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_MODELS_ID);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
          }
          server.ws.send({ type: 'full-reload' });
        }
      };
      server.watcher.on('add', invalidate);
      server.watcher.on('unlink', invalidate);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), modelsManifestPlugin()],
  server: {
    host: true,
    port: 5173,
    allowedHosts: true,
  },
  preview: {
    host: true,
    port: 4173,
    allowedHosts: true,
  },
});
