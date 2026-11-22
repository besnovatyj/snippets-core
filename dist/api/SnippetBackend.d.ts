import { HttpClient } from '../api/HttpClient';
import type { SnippetTreeDto } from '../api/dto';
/**
 * Порт источника сниппетов. Единая точка выбора реализации (по аналогии с
 * `IFileManagerBackend` в filemanager-core): интеграция может подменить бэкенд, не трогая пикер.
 */
export interface ISnippetBackend {
    /** Загрузить дерево сниппетов. Принудительное обновление обходит кеш источника. */
    fetchTree(refresh?: boolean): Promise<SnippetTreeDto>;
}
/** HTTP-реализация порта по умолчанию: тянет дерево одним GET-запросом. */
export declare class HttpSnippetBackend implements ISnippetBackend {
    private readonly http;
    constructor(http: HttpClient);
    fetchTree(refresh?: boolean): Promise<SnippetTreeDto>;
}
/** Возвращает HTTP-источник с общим кешем для данной конфигурации. */
export declare function getPageSnippetBackend(url: string, headers?: Record<string, string>): ISnippetBackend;
//# sourceMappingURL=SnippetBackend.d.ts.map