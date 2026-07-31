import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  build: {
    // Target modern browsers — smaller, faster bundles
    target: 'es2020',

    rollupOptions: {
      output: {
        // Manual chunk splitting for optimal caching
        manualChunks(id) {
          // Heavy vendor libraries → their own chunk
          if (id.includes('node_modules/framer-motion'))   return 'vendor-framer';
          if (id.includes('node_modules/swiper'))          return 'vendor-swiper';
          if (id.includes('node_modules/lucide-react'))    return 'vendor-lucide';
          if (id.includes('node_modules/react-router'))    return 'vendor-router';
          if (id.includes('node_modules/react-hook-form')) return 'vendor-forms';
          if (id.includes('node_modules/zod'))             return 'vendor-forms';
          if (id.includes('node_modules/@hookform'))       return 'vendor-forms';
          if (id.includes('node_modules/react-helmet'))    return 'vendor-helmet';
          // Remaining node_modules → shared vendor chunk
          if (id.includes('node_modules'))                 return 'vendor';
        },
      },
    },

    // Only warn above 600 kB per chunk
    chunkSizeWarningLimit: 600,
  },

  // Resolve aliases for clean imports (optional convenience)
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});
