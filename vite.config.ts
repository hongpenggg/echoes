import path from 'node:path';
import { readdirSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite';

type Handler = (request: Request) => Promise<Response>;
type Loader = (file: string) => Promise<{ POST?: Handler }>;

/**
 * Serves api/*.ts from the Vite dev and preview servers, so the whole app runs
 * locally without the Vercel CLI. Vercel serves the same files in production.
 */
function localApi(): Plugin {
  const names = new Set(
    readdirSync(path.resolve(__dirname, 'api')).map((f) => f.replace(/\.ts$/, '')),
  );
  const middleware =
    (load: Loader): Connect.NextHandleFunction =>
    (req, res, next) => {
      const name = /^\/api\/([\w-]+)\/?(?:\?.*)?$/.exec(req.url ?? '')?.[1];
      if (!name || !names.has(name)) return next();
      respond(name, load, req, res).catch((e: unknown) => {
        console.error(e);
        res.statusCode = 500;
        res.end();
      });
    };
  return {
    name: 'echoes-local-api',
    configureServer(server) {
      server.middlewares.use(middleware((file) => server.ssrLoadModule(file)));
    },
    async configurePreviewServer(server) {
      const { createServer } = await import('vite');
      const loader = await createServer({
        configFile: false,
        root: __dirname,
        appType: 'custom',
        server: { middlewareMode: true, hmr: false, ws: false },
        optimizeDeps: { noDiscovery: true },
      });
      server.httpServer.on('close', () => void loader.close());
      server.middlewares.use(middleware((file) => loader.ssrLoadModule(file)));
    },
  };
}

async function respond(name: string, load: Loader, req: IncomingMessage, res: ServerResponse) {
  const { POST } = await load(`/api/${name}.ts`);
  if (!POST || req.method !== 'POST') {
    res.statusCode = 405;
    res.end();
    return;
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) if (v) headers.set(k, String(v));
  headers.set('x-real-ip', req.socket.remoteAddress ?? 'local');
  const response = await POST(
    new Request(`http://${req.headers.host}${req.url}`, {
      method: 'POST',
      headers,
      body: Buffer.concat(chunks),
    }),
  );
  res.statusCode = response.status;
  response.headers.forEach((v, k) => res.setHeader(k, v));
  res.end(Buffer.from(await response.arrayBuffer()));
}

export default defineConfig(({ mode }) => {
  // Server-side variables for the local API. Nothing here reaches the client
  // bundle: Vite only exposes names that start with VITE_, and we use none.
  for (const [k, v] of Object.entries(
    loadEnv(mode, __dirname, ['OPENROUTER_', 'ECHOES_', 'APP_URL']),
  )) {
    process.env[k] ??= v;
  }
  return {
    server: { port: 3000, host: true },
    preview: { port: 4173 },
    plugins: [react(), tailwindcss(), localApi()],
    resolve: { alias: { '@': path.resolve(__dirname, '.') } },
    build: { target: 'es2022' },
  };
});
