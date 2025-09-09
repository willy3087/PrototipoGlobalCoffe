import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { Plugin } from 'vite';

// Plugin para servir arquivos PDF corretamente
function pdfServePlugin(): Plugin {
  return {
    name: 'pdf-serve',
    configureServer(server) {
      server.middlewares.use('/doc', (req, res, next) => {
        if (req.url && req.url.endsWith('.pdf')) {
          try {
            // Decodifica a URL para lidar com caracteres especiais
            const decodedUrl = decodeURIComponent(req.url);
            const filePath = path.join(process.cwd(), 'public', 'doc', decodedUrl.replace('/doc/', ''));
            
            console.log('PDF Middleware - Tentando servir:', filePath);
            
            if (fs.existsSync(filePath)) {
              const pdfBuffer = fs.readFileSync(filePath);
              res.setHeader('Content-Type', 'application/pdf');
              res.setHeader('Content-Length', pdfBuffer.length.toString());
              res.setHeader('Cache-Control', 'public, max-age=3600');
              res.setHeader('Accept-Ranges', 'bytes');
              res.end(pdfBuffer);
              return;
            } else {
              console.log('PDF não encontrado:', filePath);
              res.statusCode = 404;
              res.end('PDF not found');
              return;
            }
          } catch (error) {
            console.error('Erro ao servir PDF:', error);
            res.statusCode = 500;
            res.end('Internal Server Error');
            return;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), pdfServePlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@services': path.resolve(__dirname, './src/services'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@types': path.resolve(__dirname, './src/types'),
      '@styles': path.resolve(__dirname, './src/styles')
    }
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('development'),
    __DEV__: true
  },
  mode: 'development',
  server: {
    port: 5173,
    open: true,
    middlewareMode: false,
    fs: {
      // Allow serving files from one level up to the project root
      allow: ['..']
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['@chakra-ui/react', '@emotion/react', '@emotion/styled'],
          charts: ['chart.js', 'react-chartjs-2'],
          maps: ['leaflet', 'react-leaflet'],
          mermaid: ['mermaid']
        }
      }
    }
  },
  optimizeDeps: {
    include: [
      'mermaid', 
      'react-markdown',
      'mermaid/dist/mermaid.esm.min.mjs'
    ],
    exclude: [],
    force: true
  }
});