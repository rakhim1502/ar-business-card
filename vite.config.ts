import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  assetsInclude: ['**/*.mind', '**/*.glb', '**/*.gltf'],
  server: { host: '0.0.0.0' },
  optimizeDeps: {
    exclude: ['mind-ar'],
  },
});