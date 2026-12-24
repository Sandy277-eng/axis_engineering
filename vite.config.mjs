import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              debugName: 'axis-chunk-groups',
              name(moduleId) {
                if (moduleId.includes('node_modules')) {
                  if (
                    moduleId.includes('react-router') ||
                    moduleId.includes('react-dom') ||
                    /[\\/]node_modules[\\/]react[\\/]/.test(moduleId)
                  ) {
                    return 'vendor-react';
                  }
                  if (moduleId.includes('gsap')) {
                    return 'vendor-gsap';
                  }
                  return 'vendor';
                }
                if (moduleId.includes('productData')) {
                  return 'product-catalog';
                }
                return null;
              }
            }
          ]
        }
      }
    }
  }
});
