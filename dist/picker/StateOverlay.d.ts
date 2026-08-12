/**
 * Лёгкий оверлей состояния (загрузка/ошибка), показываемый до готовности дерева.
 *
 * Переиспользует те же стили в Shadow DOM, что и основной пикер, чтобы визуально совпадать.
 * Отдельный от вью, потому что живёт в другой фазе жизненного цикла (пока данных ещё нет).
 */
export declare class StateOverlay {
    private readonly onClose;
    private readonly host;
    private readonly shadow;
    private readonly messageEl;
    constructor(onClose: () => void);
    mount(message: string): void;
    showError(message: string): void;
    destroy(): void;
}
//# sourceMappingURL=StateOverlay.d.ts.map