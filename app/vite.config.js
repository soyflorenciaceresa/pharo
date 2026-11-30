import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// El design system (tokens, componentes, íconos, templates) viene del paquete
// `@pharo/design-system`. `dedupe` evita dos copias de React si el paquete
// se enlaza desde una carpeta local (`npm link` / `file:`).
export default defineConfig({
  plugins: [react()],
  resolve: { dedupe: ['react', 'react-dom'] },
});
