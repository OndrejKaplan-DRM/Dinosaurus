import { defineConfig } from 'vite';
import { buildInfo } from './tools/build-info.mjs';

export default defineConfig({
  server: { host: '0.0.0.0', allowedHosts: ['terminal.local'] },
  define: { __BUILD__: JSON.stringify(buildInfo()) },
});
