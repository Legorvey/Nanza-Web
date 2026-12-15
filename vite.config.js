import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const CANDIDATE_MEDIA_WHITELIST = {
  'alfamart/recruitment-on-camera': 'Nazwa-Website-Content-Pack/assets/review/alfamart/recruitment-on-camera.jpeg',
  'alfamart/alfability-interview': 'Nazwa-Website-Content-Pack/assets/review/alfamart/alfability-interview.jpeg',
  'alfamart/seminar-coverage': 'Nazwa-Website-Content-Pack/assets/review/alfamart/seminar-coverage.jpeg',
  'alfamart/corporate-event': 'Nazwa-Website-Content-Pack/assets/review/alfamart/corporate-event.jpeg',
  'alfamart/published-content-feed': 'Nazwa-Website-Content-Pack/assets/review/alfamart/published-content-feed.jpeg',
  'mimu/product-packaging': 'Nazwa-Website-Content-Pack/assets/review/mimu/product-packaging.jpeg',
  'mimu/popup-promotion': 'Nazwa-Website-Content-Pack/assets/review/mimu/popup-promotion.jpeg',
  'mimu/customer-interaction': 'Nazwa-Website-Content-Pack/assets/review/mimu/customer-interaction.jpeg',
  'mimu/team-activation': 'Nazwa-Website-Content-Pack/assets/review/mimu/team-activation.jpeg',
  'ikom-channel/on-camera-reporting': 'Nazwa-Website-Content-Pack/assets/review/ikom-channel/on-camera-reporting.jpeg',
  'ikom-channel/studio-production': 'Nazwa-Website-Content-Pack/assets/review/ikom-channel/studio-production.jpeg',
  'ikom-channel/campus-coverage': 'Nazwa-Website-Content-Pack/assets/review/ikom-channel/campus-coverage.jpeg',
  'opsy-store/footwear-assortment': 'Nazwa-Website-Content-Pack/assets/review/opsy-store/footwear-assortment.jpeg',
  'opsy-store/social-promotion': 'Nazwa-Website-Content-Pack/assets/review/opsy-store/social-promotion.jpeg',
  'mealth-wellness/team-consultation': 'Nazwa-Website-Content-Pack/assets/review/mealth-wellness/team-consultation.jpeg',
  'mealth-wellness/yoga-activities': 'Nazwa-Website-Content-Pack/assets/review/mealth-wellness/yoga-activities.jpeg',
  'mealth-wellness/content-direction': 'Nazwa-Website-Content-Pack/assets/review/mealth-wellness/content-direction.jpeg',
  'kpm-telkom/gemastik': 'Nazwa-Website-Content-Pack/assets/review/kpm-telkom/gemastik.jpeg',
  'kpm-telkom/protocol-team': 'Nazwa-Website-Content-Pack/assets/review/kpm-telkom/protocol-team.jpeg',
  'kpm-telkom/event-coverage': 'Nazwa-Website-Content-Pack/assets/review/kpm-telkom/event-coverage.jpeg',
  'sdgs-renewable-energy/community-team': 'Nazwa-Website-Content-Pack/assets/review/sdgs-renewable-energy/community-team.jpeg',
};

const LOCAL_REVIEW_PREFIX = '/__local-review-media/';

function isLoopbackRequest(req) {
  const remote = req.socket?.remoteAddress || '';
  const isLoopbackIp =
    remote === '127.0.0.1' || remote === '::1' || remote === '::ffff:127.0.0.1';
  const host = (req.headers?.host || '').toLowerCase();
  const isLocalHost =
    host.startsWith('127.0.0.1:') ||
    host === '127.0.0.1' ||
    host.startsWith('localhost:') ||
    host === 'localhost' ||
    host.startsWith('[::1]:') ||
    host === '[::1]';
  return isLoopbackIp && isLocalHost;
}

function protectStagingAndDrafts() {
  let isBuild = false;
  let projectRoot = process.cwd();
  return {
    name: 'protect-staging-and-drafts',
    configResolved(config) {
      isBuild = config.command === 'build';
      projectRoot = config.root || process.cwd();
    },
    configureServer(server) {
      const reviewRoot = path.resolve(
        projectRoot,
        'Nazwa-Website-Content-Pack',
        'assets',
        'review',
      );
      server.middlewares.use((req, res, next) => {
        const rawUrl = req.url || '';
        const pathname = rawUrl.split('?')[0];
        let decoded = pathname;
        try {
          decoded = decodeURIComponent(pathname);
        } catch {
          res.statusCode = 400;
          res.end('Bad request');
          return;
        }

        if (
          /nazwa-website-content-pack/i.test(pathname) ||
          /nazwa-website-content-pack/i.test(decoded)
        ) {
          res.statusCode = 403;
          res.end('Forbidden');
          return;
        }

        if (decoded.startsWith(LOCAL_REVIEW_PREFIX)) {
          if (!isLoopbackRequest(req)) {
            res.statusCode = 403;
            res.end('Forbidden');
            return;
          }
          if (req.method !== 'GET' && req.method !== 'HEAD') {
            res.statusCode = 405;
            res.end('Method not allowed');
            return;
          }
          const key = decoded.slice(LOCAL_REVIEW_PREFIX.length);
          if (!key || key.includes('..') || !Object.hasOwn(CANDIDATE_MEDIA_WHITELIST, key)) {
            res.statusCode = 404;
            res.end('Not found');
            return;
          }
          const resolved = path.resolve(projectRoot, CANDIDATE_MEDIA_WHITELIST[key]);
          if (!resolved.startsWith(reviewRoot + path.sep)) {
            res.statusCode = 403;
            res.end('Forbidden');
            return;
          }
          let stats;
          try {
            stats = fs.lstatSync(resolved);
          } catch {
            res.statusCode = 404;
            res.end('Not found');
            return;
          }
          if (!stats.isFile()) {
            res.statusCode = 404;
            res.end('Not found');
            return;
          }
          res.statusCode = 200;
          res.setHeader('Content-Type', 'image/jpeg');
          res.setHeader('X-Content-Type-Options', 'nosniff');
          res.setHeader('Cache-Control', 'no-store');
          if (req.method === 'HEAD') {
            res.end();
            return;
          }
          fs.createReadStream(resolved).pipe(res);
          return;
        }

        next();
      });
    },
    resolveId(id) {
      if (isBuild && /(?:_drafts|Nazwa-Website-Content-Pack|__local-review-media)/i.test(id)) {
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
        '**/living-fur-footer-reference.txt',
        '**/nanza-N-brand-assets/**',
        '**/nanza-N-brand-assets.zip',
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
