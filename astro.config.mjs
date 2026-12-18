// @ts-check
import { defineConfig } from 'astro/config';


import tailwindcss from '@tailwindcss/vite';

import toolbarRoutes from '@shiftescape/astro-toolbar-routes';
import envInspector from '@shiftescape/astro-env-inspector';

import node from '@astrojs/node';

import mdx from '@astrojs/mdx';

import solidJs from '@astrojs/solid-js';

// https://astro.build/config
export default defineConfig({
  srcDir: './src',
  outDir: './dist',
  publicDir: './public',
  cacheDir: './node_modules/.astro',

  site: 'https://astromakase.samuscodes.io',
  base: '/',
  adapter: node({
    mode: 'standalone'
  }),
  output: 'static',
  env: {
    schema: {
      SQLITE_PATH: {
        type: 'string',
        access: 'secret',
        context: 'server',
        default: 'file://./data/test.db'
      }
    },
    validateSecrets: false
  },
  devToolbar: {
    enabled: true,
    placement: 'bottom-right'
  },
  integrations: [toolbarRoutes(), envInspector(), mdx(), solidJs()],
  vite: {
    plugins: [
      tailwindcss()
    ]
  }
});