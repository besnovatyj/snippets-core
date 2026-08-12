/*
 * Copyright (c) 2026 Besnovatyj. Licensed under the MIT License.
 */

/**
 * Контракт JSON-ответа бэкенда с деревом сниппетов.
 *
 * Зеркалит PHP-эндпоинт `GET /Snippets/backend/api/tree`
 * ({@link https://github.com/besnovatyj/yii2-cms-snippets} — `ApiController::actionTree`).
 * Любой источник сниппетов (не только модуль yii2-cms-snippets) обязан отдавать эту форму.
 */
export interface SnippetTreeDto {
  groups: SnippetGroupDto[];
}

/** Категория сниппетов (один уровень группировки в пикере). */
export interface SnippetGroupDto {
  /** Стабильный id группы (пустая строка — «Без категории»). */
  id: string;
  /** Подпись категории. */
  label: string;
  /** Сниппеты группы в порядке отображения. */
  items: SnippetDto[];
}

/** Один сниппет — готовый кусок HTML/текста для вставки в контент редактора. */
export interface SnippetDto {
  /** Стабильный id сниппета. */
  id: string;
  /** Подпись для списка/поиска. */
  title: string;
  /** Тело, вставляемое в контент «как есть». */
  html: string;
  /** Превью для пикера. null — превью строится из {@link html}. */
  preview: string | null;
  /** Доп. ключевые слова для поиска (помимо {@link title}). */
  keywords: string[];
}
