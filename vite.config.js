import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Change 'HW-19-react' to your actual repository name if it's different,
// this is required for GitHub Pages to serve assets correctly.
export default defineConfig({
  plugins: [react()],
  base: '/HW-19-react/',
});
