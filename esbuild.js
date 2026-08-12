/*
 * Copyright (c) 2026 Besnovatyj. Licensed under the MIT License.
 */

// Сборка standalone-бандла пикера сниппетов (dist/standalone.js).
// SCSS вшивается в JS (css-text) — стили пикера едут внутри бандла и монтируются в Shadow DOM,
// поэтому подключать отдельный CSS-файл не нужно и стили изолированы от страницы-хоста.

import * as esbuild from 'esbuild';
import {sassPlugin} from 'esbuild-sass-plugin';
import autoprefixer from 'autoprefixer';
import postcssImport from 'postcss-import';

import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function build() {
  try {
    await esbuild.build({
      entryPoints: [path.resolve(__dirname, 'src/standalone.ts')],
      bundle: true,
      outfile: path.resolve(__dirname, 'dist/standalone.js'),
      format: 'esm',
      legalComments: 'none',
      target: 'ESNext',
      minify: true,
      platform: 'browser',
      sourcemap: true,
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
      plugins: [
        sassPlugin({
          type: 'css-text', // Вшивать компилированный CSS в JS-бандл строкой (не отдельный файл).
          style: 'compressed',
          postcss: {
            plugins: [postcssImport(), autoprefixer()],
          },
        }),
      ],
    });
    console.log('✅ snippets-core (standalone) собран');
  } catch (e) {
    console.error(`💥 Ошибка сборки snippets-core: ${e.message}`);
    process.exit(1);
  }
}

build();
