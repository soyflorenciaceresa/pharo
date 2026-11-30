import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// El design system (tokens, componentes, íconos, templates) viene del paquete
// `@pharo/design-system`. `dedupe` evita dos copias de React cuando el paquete
// está enlazado desde una carpeta local (`file:`).
export default defineConfig({
  plugins: [react()],
  resolve: { dedupe: ['react', 'react-dom'] },
  server: { fs: { allow: ['..', '../../pharo-design-system'] } },
});
