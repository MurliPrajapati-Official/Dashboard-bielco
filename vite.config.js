import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import { cpSync } from 'node:fs';

export default defineConfig(({ command, mode }) => {
  const isProd = mode === 'production';

  return {
    root: '.',
    base: command === 'serve' ? '/' : (process.env.BASE_PATH ?? '/'),
    publicDir: 'public',
    plugins: [
      react(),
      {
        name: 'copy-v4-modules',
        closeBundle() {
          if (command === 'build') {
            try {
              cpSync('src/v4', 'dist/src/v4', { recursive: true });
              console.log('✓ Successfully copied src/v4 modules to dist/src/v4');
            } catch (err) {
              console.error('Failed to copy src/v4 modules:', err);
            }
          }
        }
      }
    ],
    logLevel: 'info',
    clearScreen: false,
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      chunkSizeWarningLimit: 1000,
      sourcemap: isProd ? 'hidden' : true,
      target: 'es2022',
      rollupOptions: {
        plugins: [
          visualizer({
            filename: 'dist/stats.html',
            open: false,
            gzipSize: true,
            brotliSize: true,
            template: 'treemap'
          })
        ],
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return;
            if (/node_modules\/echarts\//.test(id)) return 'vendor-echarts';
            if (/node_modules\/datatables\.net\//.test(id)) return 'vendor-tables';
            if (/node_modules\/leaflet\//.test(id)) return 'vendor-maps';
          },
          assetFileNames: (assetInfo) => {
            const name = assetInfo.name ?? assetInfo.names?.[0] ?? '';
            if (/\.(png|jpe?g|svg|gif|tiff|bmp|ico)$/i.test(name)) {
              return `images/[name]-[hash][extname]`;
            }
            if (/\.(woff2?|eot|ttf|otf)$/i.test(name)) {
              return `fonts/[name]-[hash][extname]`;
            }
            return `assets/[name]-[hash][extname]`;
          },
          chunkFileNames: 'js/[name]-[hash].js',
          entryFileNames: 'js/[name]-[hash].js'
        }
      },
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
          unsafe_comps: true,
          passes: 3,
          pure_getters: true,
          reduce_vars: true,
          collapse_vars: true,
          dead_code: true,
          unused: true
        },
        mangle: {
          safari10: true
        },
        format: {
          comments: false
        }
      }
    },
    esbuild: {
      target: 'es2022'
    },
    server: {
      port: Number(process.env.PORT) || 9173,
      host: true,
      proxy: {
        '/api': {
          target: process.env.API_URL || 'http://localhost:8080',
          changeOrigin: true
        }
      },
      watch: {
        usePolling: false,
        interval: 100,
        ignored: ['**/node_modules/**', '**/dist/**', '**/examples/**']
      },
      hmr: {
        overlay: false
      }
    },
    preview: {
      port: Number(process.env.PREVIEW_PORT) || 9174,
      host: true
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-router-dom', 'echarts', 'datatables.net', 'leaflet'],
      force: false
    },
    css: {
      devSourcemap: !isProd,
      preprocessorOptions: {
        scss: {
          silenceDeprecations: ['legacy-js-api', 'import', 'global-builtin', 'color-functions'],
          includePaths: ['node_modules'],
          sourceMap: !isProd,
          sourceMapContents: !isProd
        }
      }
    },
    define: {
      global: 'globalThis',
      process: JSON.stringify({
        env: {
          NODE_ENV: mode
        }
      }),
      'process.env': JSON.stringify({
        NODE_ENV: mode
      }),
      'process.env.NODE_ENV': JSON.stringify(mode)
    }
  };
});
