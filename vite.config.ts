import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function resolveViteBase(hasCname: boolean): '/' | '/artha-releases/' {
  return hasCname ? '/' : '/artha-releases/';
}

const hasCnameFile = fs.existsSync(path.resolve(__dirname, 'CNAME'));

export default defineConfig({
  base: resolveViteBase(hasCnameFile),
  plugins: [react(), tailwindcss()],
});
