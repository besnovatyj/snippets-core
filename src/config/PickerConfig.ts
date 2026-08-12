/*
 * Copyright (c) 2026 Besnovatyj. Licensed under the MIT License.
 */

import type {ISnippetBackend} from '@/api/SnippetBackend';

/**
 * Конфиг пикера сниппетов, передаваемый интеграцией (адаптером редактора).
 *
 * Верхний уровень — мир редактора: коннектор и заголовки приходят из PHP-виджета, а `onSelect`
 * вставляет выбранный HTML в контент конкретного движка. Пикер о редакторе ничего не знает.
 */
export interface SnippetPickerConfig {
  /** URL эндпоинта дерева сниппетов (обязателен, если не передан свой {@link backend}). */
  snippetsUrl: string;
  /** Доп. HTTP-заголовки (CSRF, X-Requested-With). */
  headers?: Record<string, string>;
  /** Заголовок окна пикера. */
  title?: string;

  /** Пользователь выбрал сниппет — вставить его HTML в контент и закрыть окно. */
  onSelect: (html: string) => void;
  /** Окно закрыто (крестик, Esc, backdrop) — освободить ресурсы интеграции. */
  onClose?: () => void;

  /**
   * Переопределение источника сниппетов. По умолчанию — HTTP по {@link snippetsUrl}.
   * Нужно редко (тесты, нестандартный транспорт).
   */
  backend?: ISnippetBackend;
}
