import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const PROD_CSP_META = `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; frame-src https://maps.google.com https://www.google.com; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'" />`;

function productionCspPlugin() {
  return {
    name: 'inject-production-csp',
    transformIndexHtml(html, ctx) {
      if (ctx.server) return html;
      return html.replace('<meta name="referrer"', `${PROD_CSP_META}\n    <meta name="referrer"`);
    },
  };
}

export default defineConfig({
  plugins: [react(), productionCspPlugin()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    open: true,
  },
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['framer-motion'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
});
