/*
 * Copyright (c) 2026 Besnovatyj. Licensed under the MIT License.
 */

// Публичный API пикера сниппетов — framework-agnostic ядро.
// Никаких зависимостей от редакторов: модуль монтируется на любой странице.
// Адаптеры движков (Jodit, CKEditor) импортируют ровно этот набор.

// Жизненный цикл пикера
export {createSnippetPicker} from '@/picker/SnippetPicker';
export type {SnippetPickerRuntime} from '@/picker/SnippetPicker';
export type {SnippetPickerConfig} from '@/config/PickerConfig';

// Контракт бэкенда и HTTP-реализация по умолчанию
export type {ISnippetBackend} from '@/api/SnippetBackend';
export {HttpSnippetBackend} from '@/api/SnippetBackend';
export {HttpClient} from '@/api/HttpClient';

// Контракты ответа API (нужны интеграциям/своим бэкендам)
export type {SnippetTreeDto, SnippetGroupDto, SnippetDto} from '@/api/dto';
