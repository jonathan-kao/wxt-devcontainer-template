import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  dev: {
    server: {
      host: '0.0.0.0',
    },
  },
  webExt: {
    disabled: true,
  },
  manifest: {
    permissions: ['sidePanel'],
    action: {
      default_title: 'Open side panel',
    },
  },
});
