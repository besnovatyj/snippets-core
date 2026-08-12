/** Конфиг http-клиента ядра сниппетов. */
export interface HttpClientConfig {
    /** Полный URL эндпоинта дерева сниппетов. */
    baseUrl: string;
    /** Доп. заголовки (например X-Requested-With). */
    headers?: Record<string, string>;
}
/**
 * Минимальный http-клиент (только чтение дерева сниппетов).
 *
 * Осознанно узкий: сниппеты read-only с точки зрения фронта — управление ими живёт в админке
 * Yii, здесь нужен только GET. Полноценный CRUD-клиент (как в filemanager-core) избыточен.
 */
export declare class HttpClient {
    private readonly config;
    constructor(config: HttpClientConfig);
    get<T>(init?: RequestInit): Promise<T>;
}
//# sourceMappingURL=HttpClient.d.ts.map