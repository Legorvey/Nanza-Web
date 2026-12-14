import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

function protectStagingAndDrafts() {
  let isBuild = false;
  return {
    name: 'protect-staging-and-drafts',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url || '';
        let decoded = url;
        try {
          decoded = decodeURIComponent(url);
        } catch {
          decoded = url;
        }
        if (/nazwa-website-content-pack/i.test(decoded)) {
          res.statusCode = 403;
          res.end('Forbidden');
          return;
        }
        next();
      });
    },
    resolveId(id) {
      if (isBuild && /(?:_drafts|Nazwa-Website-Content-Pack)/i.test(id)) {
        throw new Error(
          `Blocked staging or draft module from production bundle: ${id}`,
        );
      }
      return null;
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), protectStagingAndDrafts()],
  server: {
    host: '127.0.0.1',
    fs: {
      deny: [
        '.env',
        '.env.*',
        '*.{crt,pem}',
        '**/.git/**',
        '**/Nazwa-Website-Content-Pack/**',
        '**/Nazwa-Website-Content-Pack.zip',
      ],
    },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'vendor', test: /node_modules/ }],
        },
      },
    },
  },
});
