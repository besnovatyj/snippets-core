/*
 * Copyright (c) 2026 Besnovatyj. Licensed under the MIT License.
 */

import {HttpClient} from '@/api/HttpClient';
import type {SnippetTreeDto} from '@/api/dto';

/**
 * Порт источника сниппетов. Единая точка выбора реализации (по аналогии с
 * `IFileManagerBackend` в filemanager-core): интеграция может подменить бэкенд, не трогая пикер.
 */
export interface ISnippetBackend {
  /** Загрузить дерево сниппетов. Принудительное обновление обходит кеш источника. */
  fetchTree(refresh?: boolean): Promise<SnippetTreeDto>;
}

/** HTTP-реализация порта по умолчанию: тянет дерево одним GET-запросом. */
export class HttpSnippetBackend implements ISnippetBackend {
  constructor(private readonly http: HttpClient) {
  }

  fetchTree(refresh = false): Promise<SnippetTreeDto> {
    return this.http.get<SnippetTreeDto>(refresh ? {cache: 'reload'} : undefined);
  }
}

/** Кеш дерева в памяти страницы, общий для пикеров с одним URL и набором заголовков. */
const pageBackends = new Map<string, ISnippetBackend>();

/** Возвращает HTTP-источник с общим кешем для данной конфигурации. */
export function getPageSnippetBackend(url: string, headers?: Record<string, string>): ISnippetBackend {
  const baseUrl = new URL(url, document.baseURI).href;
  const requestHeaders: [string, string][] = [];
  new Headers(headers).forEach((value, name) => requestHeaders.push([name, value]));
  const key = JSON.stringify([baseUrl, requestHeaders]);
  const existing = pageBackends.get(key);
  if (existing) {
    return existing;
  }

  const source = new HttpSnippetBackend(new HttpClient({baseUrl, headers: Object.fromEntries(requestHeaders)}));
  let cached: SnippetTreeDto | undefined;
  let pending: Promise<SnippetTreeDto> | undefined;

  const backend: ISnippetBackend = {
    fetchTree(refresh = false): Promise<SnippetTreeDto> {
      if (!refresh && cached) {
        return Promise.resolve(cached);
      }

      pending ??= source.fetchTree(refresh).then((tree) => {
        cached = tree;
        return tree;
      }).finally(() => {
        pending = undefined;
      });
      return pending;
    },
  };

  pageBackends.set(key, backend);
  return backend;
}
