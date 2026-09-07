import react from '@vitejs/plugin-react-swc';
import path from 'path';
import { defineConfig } from 'vite';

// ----------------------------------------------------------------------

export default defineConfig({
  plugins: [
    react(),
    // checker({ ... }),
  ],
  resolve: {
    alias: {
      // This is cleaner and more compatible
      'src': path.resolve(__dirname, 'src'),
      // Optional: also add '@' alias
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 3001,
    host: 'localhost',
    open: true,
    // Enable HTTPS for Facebook SDK (required for FB.login)
    // Vite will automatically generate self-signed certificates
    // https: true,
  },
  preview: {
    port: 3030,
    // ALL ACCESS FOR ALL HOSTS
    allowedHosts: ['*']
  },
});