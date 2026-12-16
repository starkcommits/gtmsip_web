import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import {
  buildWaitlistCsv,
  buildWaitlistXlsx,
  type WaitlistExportRecord,
} from './worker/xlsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readLocalEntries(filePath: string): WaitlistExportRecord[] {
  if (!fs.existsSync(filePath)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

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

      server.middlewares.use('/api/waitlist/export', (req, res, next) => {
        if (req.method !== 'GET') {
          next();
          return;
        }
        const entries = readLocalEntries(filePath);
        const url = new URL(req.url ?? '/', 'http://localhost');
        const format = url.searchParams.get('format')?.toLowerCase();
        if (format === 'csv') {
          const csv = buildWaitlistCsv(entries);
          res.setHeader('Content-Type', 'text/csv; charset=utf-8');
          res.setHeader(
            'Content-Disposition',
            'attachment; filename="gtmsip-waitlist.csv"',
          );
          res.end(csv);
          return;
        }
        if (format === 'json') {
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ count: entries.length, entries }));
          return;
        }
        const xlsx = buildWaitlistXlsx(entries);
        res.setHeader(
          'Content-Type',
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        );
        res.setHeader(
          'Content-Disposition',
          'attachment; filename="gtmsip-waitlist.xlsx"',
        );
        res.end(Buffer.from(xlsx));
      });

      server.middlewares.use('/api/waitlist', (req, res, next) => {
        if (req.method === 'GET') {
          const entries = readLocalEntries(filePath);
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ count: entries.length }));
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
              const email = String(entry.email ?? '').trim().toLowerCase();
              if (!email || !EMAIL_RE.test(email)) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Please enter a valid work email address.' }));
                return;
              }
              const entries = readLocalEntries(filePath);
              const existing = entries.find(
                (item) => String(item.email ?? '').trim().toLowerCase() === email,
              );
              if (existing) {
                res.setHeader('Content-Type', 'application/json');
                res.end(
                  JSON.stringify({
                    success: true,
                    spotNumber: existing.spotNumber,
                    count: entries.length,
                    alreadyJoined: true,
                  }),
                );
                return;
              }

              const spotNumber = entries.length + 1;
              const newRecord: WaitlistExportRecord = {
                id: `lead_${Date.now()}`,
                spotNumber,
                fullName: String(entry.fullName ?? '').trim() || 'Waitlist Subscriber',
                phoneNumber: String(entry.phoneNumber ?? '').trim(),
                email,
                organization: String(entry.organization ?? '').trim() || 'Independent',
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
                  alreadyJoined: false,
                }),
              );
            } catch (err: unknown) {
              const message = err instanceof Error ? err.message : 'Invalid request';
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: message }));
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
