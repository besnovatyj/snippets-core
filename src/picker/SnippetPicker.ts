/*
 * Copyright (c) 2026 Besnovatyj. Licensed under the MIT License.
 */

import {getPageSnippetBackend, type ISnippetBackend} from '@/api/SnippetBackend';
import type {SnippetPickerConfig} from '@/config/PickerConfig';
import {SnippetPickerView} from '@/picker/SnippetPickerView';
import {StateOverlay} from '@/picker/StateOverlay';

/** Управление жизненным циклом одного открытого пикера. */
export interface SnippetPickerRuntime {
  /** Открыть окно: загрузить дерево и показать пикер. Повторный вызов при открытом — no-op. */
  open(): Promise<void>;
  /** Закрыть окно и освободить ресурсы. */
  close(): void;
}

/**
 * Рантайм пикера сниппетов: связывает загрузку дерева (бэкенд), отображение (вью) и коллбэки
 * интеграции. Аналог `AppRuntime` в filemanager-core, но радикально проще — сниппеты read-only.
 */
class SnippetPicker implements SnippetPickerRuntime {
  private readonly backend: ISnippetBackend;
  private view: SnippetPickerView | null = null;
  private state: StateOverlay | null = null;
  private opened = false;

  constructor(private readonly config: SnippetPickerConfig) {
    this.backend = config.backend ?? getPageSnippetBackend(config.snippetsUrl, config.headers);
  }

  async open(): Promise<void> {
    if (this.opened) {
      return;
    }
    this.opened = true;

    const state = new StateOverlay(() => this.close());
    this.state = state;
    state.mount('Загрузка сниппетов…');

    try {
      const tree = await this.backend.fetchTree();

      // Пока грузили — окно могли закрыть.
      if (this.state !== state) {
        return;
      }

      state.destroy();
      this.state = null;

      this.view = new SnippetPickerView(
        tree.groups,
        this.config.title ?? 'Сниппеты',
        {
          onInsert: (snippet) => {
            this.config.onSelect(snippet.html);
            this.close();
          },
          onClose: () => this.close(),
          onRefresh: () => this.refresh(),
        },
      );
      this.view.mount();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Не удалось загрузить сниппеты';
      if (this.state === state) {
        state.showError(message);
      }
    }
  }

  /** Обновляет дерево в текущем окне, если оно ещё открыто после запроса. */
  private async refresh(): Promise<void> {
    const view = this.view;
    if (!view) {
      return;
    }

    view.setRefreshing(true);
    try {
      const tree = await this.backend.fetchTree(true);
      if (this.view === view) {
        view.replaceGroups(tree.groups);
        view.setRefreshing(false);
      }
    } catch {
      if (this.view === view) {
        view.setRefreshing(false, 'Не удалось обновить сниппеты');
      }
    }
  }

  close(): void {
    if (!this.opened) {
      return;
    }
    this.opened = false;

    this.view?.destroy();
    this.view = null;
    this.state?.destroy();
    this.state = null;

    this.config.onClose?.();
  }
}

/**
 * Фабрика пикера сниппетов — единственная публичная точка входа ядра.
 *
 * @param config коннектор, заголовки и коллбэки вставки/закрытия
 * @returns рантайм с методами {@link SnippetPickerRuntime.open}/{@link SnippetPickerRuntime.close}
 */
export function createSnippetPicker(config: SnippetPickerConfig): SnippetPickerRuntime {
  return new SnippetPicker(config);
}
