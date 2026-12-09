import babel from '@rolldown/plugin-babel';
import { defineConfig } from 'vite';

// Vite 8 (Oxc) todavía no transforma los decoradores estándar de TypeScript 5+.
// Babel los convierte solo en los archivos que contienen "@".
// https://vite.dev/guide/migration#javascript-transforms-by-oxc
const decoratorPreset = (options: Record<string, unknown>) => ({
  preset: () => ({
    plugins: [['@babel/plugin-proposal-decorators', options]],
  }),
  rolldown: {
    filter: { code: '@' },
  },
});

export default defineConfig({
  plugins: [babel({ presets: [decoratorPreset({ version: '2023-11' })] })],
});
