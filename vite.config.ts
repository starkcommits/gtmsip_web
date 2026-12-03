import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

function waitlistApiPlugin(): Plugin {
  const filePath = path.resolve(process.cwd(), 'waitlist_users.local.json');

  return {
    name: 'waitlist-api',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && req.url.includes('waitlist_users')) {
          res.statusCode = 403;
          res.end('Forbidden');
          return;
        }
        next();
      });

      server.middlewares.use('/api/waitlist', (req, res, next) => {
        if (req.method === 'GET') {
          let count = 0;
          try {
            if (fs.existsSync(filePath)) {
              const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
              if (Array.isArray(data)) count = data.length;
            }
          } catch {
            /* ignore */
          }
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ count }));
          return;
        }

        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const entry = JSON.parse(body);
              let entries: any[] = [];
              if (fs.existsSync(filePath)) {
                try {
                  entries = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
                } catch {
                  entries = [];
                }
              }
              const spotNumber = entries.length + 1;
              const newRecord = {
                id: `lead_${Date.now()}`,
                spotNumber,
                ...entry,
                createdAt: new Date().toISOString(),
              };
              entries.push(newRecord);
              fs.writeFileSync(filePath, JSON.stringify(entries, null, 2), 'utf-8');
              res.setHeader('Content-Type', 'application/json');
              res.end(
                JSON.stringify({
                  success: true,
                  spotNumber,
                  count: entries.length,
                }),
              );
            } catch (err: any) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: err.message }));
            }
          });
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), waitlistApiPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(process.cwd(), './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['gsap', 'framer-motion', 'lenis'],
        },
      },
    },
  },
});
