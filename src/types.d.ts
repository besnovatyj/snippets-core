/*
 * Copyright (c) 2026 Besnovatyj. Licensed under the MIT License.
 */

// SCSS-модули собираются esbuild-sass-plugin в режиме css-text — импорт даёт строку CSS,
// которую пикер вставляет в <style> внутри Shadow DOM.
declare module '*.scss' {
  const css: string;
  export default css;
}
