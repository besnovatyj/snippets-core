import type { SnippetDto, SnippetGroupDto } from '../api/dto';
/** Коллбэки, которыми вью сообщает рантайму о действиях пользователя. */
export interface SnippetPickerViewCallbacks {
    /** Пользователь выбрал сниппет для вставки (двойной клик / кнопка «Вставить»). */
    onInsert: (snippet: SnippetDto) => void;
    /** Пользователь закрыл окно (крестик, Esc, backdrop, «Отмена»). */
    onClose: () => void;
}
/**
 * DOM-представление пикера сниппетов в изолированном Shadow DOM.
 *
 * Держит собственное локальное состояние (активная группа, поисковый запрос, выбранный сниппет)
 * и перерисовывает только затронутые панели. Никакой доменной логики — только отображение и
 * пользовательский ввод; загрузку дерева и вставку выполняет рантайм {@link SnippetPicker}.
 */
export declare class SnippetPickerView {
    private readonly groups;
    private readonly title;
    private readonly callbacks;
    private readonly host;
    private readonly shadow;
    private activeGroupId;
    private query;
    private selected;
    private listEl;
    private previewEl;
    private insertBtn;
    private groupsEl;
    private readonly onKeyDown;
    constructor(groups: SnippetGroupDto[], title: string, callbacks: SnippetPickerViewCallbacks);
    /** Монтирует окно в документ и навешивает глобальные обработчики. */
    mount(): void;
    /** Снимает окно и обработчики. */
    destroy(): void;
    private buildLayout;
    private renderGroups;
    private groupRow;
    private renderList;
    private renderPreview;
    private select;
    private visibleSnippets;
}
//# sourceMappingURL=SnippetPickerView.d.ts.map