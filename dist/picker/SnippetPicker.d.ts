import type { SnippetPickerConfig } from '../config/PickerConfig';
/** Управление жизненным циклом одного открытого пикера. */
export interface SnippetPickerRuntime {
    /** Открыть окно: загрузить дерево и показать пикер. Повторный вызов при открытом — no-op. */
    open(): Promise<void>;
    /** Закрыть окно и освободить ресурсы. */
    close(): void;
}
/**
 * Фабрика пикера сниппетов — единственная публичная точка входа ядра.
 *
 * @param config коннектор, заголовки и коллбэки вставки/закрытия
 * @returns рантайм с методами {@link SnippetPickerRuntime.open}/{@link SnippetPickerRuntime.close}
 */
export declare function createSnippetPicker(config: SnippetPickerConfig): SnippetPickerRuntime;
//# sourceMappingURL=SnippetPicker.d.ts.map