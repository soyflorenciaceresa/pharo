import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// Los componentes y tokens viven en el kit (`../app/src`, `../tokens`) — este
// proyecto los consume tal cual, sin copiarlos, así la documentación nunca se
// desincroniza del código real.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@kit': path.resolve(__dirname, '../app/src'),
      '@tokens': path.resolve(__dirname, '../tokens'),
    },
  },
  server: { fs: { allow: ['..'] } },
});
