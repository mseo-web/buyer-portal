<template>
  <section
    aria-label="Товарные позиции заявки"
    class="rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-5 shadow-(--shadow-card) sm:p-6"
  >
    <div class="flex flex-col gap-4 border-b border-(--border-subtle) pb-4">
      <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-lg font-semibold text-(--text-primary)">
            Состав заявки и предложенные товары
          </h2>
          <p class="mt-0.5 text-xs text-(--text-secondary)">
            Для каждой строки показана исходная позиция из вашей заявки и подобранный товар поставщика.
          </p>
        </div>

        <span
          class="inline-flex items-center self-start rounded-full border border-(--border-subtle) bg-(--bg-elevated) px-3 py-1 text-xs font-medium text-(--text-secondary) sm:self-auto"
        >
          Показано: {{ orderStore.filteredItems.length }} из {{ orderStore.order.totalCount }}
        </span>
      </div>

      <!-- Фильтры и поиск -->
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex flex-wrap gap-2" role="tablist" aria-label="Фильтр позиций">
          <button
            v-for="tab in filterTabs"
            :key="tab.id"
            type="button"
            role="tab"
            :aria-selected="orderStore.itemFilter === tab.id"
            @click="orderStore.itemFilter = tab.id"
            class="rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer"
            :class="
              orderStore.itemFilter === tab.id
                ? 'border-(--accent-primary) bg-(--accent-soft) text-(--accent-primary)'
                : 'border-(--border-subtle) bg-(--bg-elevated) text-(--text-secondary) hover:border-(--border-strong) hover:text-(--text-primary)'
            "
          >
            {{ tab.label }} ({{ tab.count }})
          </button>
        </div>

        <div class="relative w-full sm:w-72">
          <input
            v-model="orderStore.searchQuery"
            type="search"
            placeholder="Поиск по названию или артикулу..."
            aria-label="Поиск по позициям заявки"
            class="w-full rounded-xl border border-(--border-subtle) bg-(--bg-elevated) px-3.5 py-2 text-sm text-(--text-primary) placeholder:text-(--text-muted) hover:border-(--border-strong)"
          />
        </div>
      </div>
    </div>

    <!-- Пустое состояние -->
    <div
      v-if="orderStore.filteredItems.length === 0"
      class="py-10 text-center text-sm text-(--text-secondary)"
    >
      По вашему запросу позиции не найдены.
      <button
        type="button"
        @click="resetFilters"
        class="ml-2 font-medium text-(--accent-primary) hover:underline cursor-pointer"
      >
        Сбросить фильтр
      </button>
    </div>

    <!-- Десктопная таблица (lg+) -->
    <div v-else class="mt-4 hidden overflow-x-auto lg:block">
      <table class="w-full border-collapse text-left text-sm">
        <thead>
          <tr class="border-b border-(--border-subtle) text-xs uppercase tracking-wider text-(--text-muted)">
            <th class="py-3 pr-3 font-semibold w-10">№</th>
            <th class="py-3 px-3 font-semibold">В вашей заявке ↔ Товар поставщика</th>
            <th class="py-3 px-3 font-semibold text-right whitespace-nowrap">Кол-во</th>
            <th class="py-3 px-3 font-semibold text-right whitespace-nowrap">Цена</th>
            <th class="py-3 px-3 font-semibold text-right whitespace-nowrap">Сумма</th>
            <th class="py-3 pl-3 font-semibold">Срок отгрузки / Статус</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-(--border-subtle)">
          <tr
            v-for="item in orderStore.filteredItems"
            :key="item.id"
            class="transition-colors hover:bg-(--bg-elevated)/60"
            :class="item.status === 'pending' ? 'bg-(--bg-subtle)/70' : ''"
          >
            <td class="py-4 pr-3 align-top text-xs font-semibold text-(--text-muted) tabular-nums">
              {{ item.id }}
            </td>

            <td class="py-4 px-3 align-top max-w-md">
              <div class="space-y-1.5">
                <div>
                  <span class="text-[11px] font-medium uppercase tracking-wide text-(--text-muted)">
                    В заявке:
                  </span>
                  <p class="font-medium text-(--text-primary) wrap-break-word">
                    {{ item.clientName }}
                  </p>
                </div>

                <div class="flex items-start gap-2 pt-0.5">
                  <span
                    class="mt-0.5 text-xs text-(--text-muted) select-none"
                    aria-hidden="true"
                  >
                    ↳
                  </span>
                  <div v-if="item.status === 'matched' && item.supplierName" class="min-w-0">
                    <span class="text-[11px] font-medium uppercase tracking-wide text-(--text-muted)">
                      Предложение поставщика:
                    </span>
                    <p class="text-sm text-(--text-secondary) wrap-break-word">
                      {{ item.supplierName }}
                    </p>
                    <span
                      v-if="item.supplierSku"
                      class="mt-1 inline-block rounded border border-(--border-subtle) bg-(--bg-elevated) px-1.5 py-0.5 text-[11px] font-mono text-(--text-muted)"
                    >
                      Арт. {{ item.supplierSku }}
                    </span>
                  </div>
                  <div v-else class="min-w-0">
                    <span class="text-[11px] font-medium uppercase tracking-wide text-(--text-muted)">
                      Предложение поставщика:
                    </span>
                    <p class="text-sm italic text-(--text-secondary)">
                      Уточняется у поставщика (аналог и стоимость в подборе)
                    </p>
                  </div>
                </div>
              </div>
            </td>

            <td class="py-4 px-3 align-top text-right whitespace-nowrap tabular-nums text-(--text-primary)">
              {{ item.quantity }} {{ item.unit }}
            </td>

            <td class="py-4 px-3 align-top text-right whitespace-nowrap tabular-nums">
              <span v-if="item.unitPriceKopecks !== null" class="text-(--text-primary)">
                {{ formatRublesFromKopecks(item.unitPriceKopecks) }}
              </span>
              <span v-else class="text-xs font-medium text-(--text-muted)">
                Уточняется
              </span>
            </td>

            <td class="py-4 px-3 align-top text-right whitespace-nowrap tabular-nums font-semibold">
              <span v-if="item.lineTotalKopecks !== null" class="text-(--text-primary)">
                {{ formatRublesFromKopecks(item.lineTotalKopecks) }}
              </span>
              <span v-else class="text-xs font-medium text-(--text-muted)">
                Уточняется
              </span>
            </td>

            <td class="py-4 pl-3 align-top">
              <div class="flex flex-col items-start gap-1.5">
                <span
                  class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                  :class="
                    item.status === 'matched'
                      ? 'border-(--status-success-border) bg-(--status-success-bg) text-(--status-success-text)'
                      : 'border-(--status-neutral-border) bg-(--status-neutral-bg) text-(--status-neutral-text)'
                  "
                >
                  {{ item.status === 'matched' ? 'Подобрано' : 'Ожидает подбора' }}
                </span>
                <span class="text-xs text-(--text-secondary)">
                  {{ item.shippingEta ?? 'Срок уточняется' }}
                </span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Мобильные карточки (< lg) -->
    <div v-if="orderStore.filteredItems.length > 0" class="mt-4 space-y-3 lg:hidden">
      <article
        v-for="item in orderStore.filteredItems"
        :key="item.id"
        class="rounded-xl border border-(--border-subtle) bg-(--bg-subtle) p-4"
      >
        <div class="flex items-start justify-between gap-2">
          <span class="text-xs font-semibold text-(--text-muted)">
            Позиция №{{ item.id }}
          </span>
          <span
            class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
            :class="
              item.status === 'matched'
                ? 'border-(--status-success-border) bg-(--status-success-bg) text-(--status-success-text)'
                : 'border-(--status-neutral-border) bg-(--status-neutral-bg) text-(--status-neutral-text)'
            "
          >
            {{ item.status === 'matched' ? 'Подобрано' : 'Ожидает подбора' }}
          </span>
        </div>

        <div class="mt-2.5 space-y-2">
          <div>
            <p class="text-[11px] font-medium uppercase tracking-wide text-(--text-muted)">
              В вашей заявке
            </p>
            <p class="text-sm font-semibold text-(--text-primary) wrap-break-word">
              {{ item.clientName }}
            </p>
          </div>

          <div class="rounded-lg border border-(--border-subtle) bg-(--bg-surface) p-2.5">
            <p class="text-[11px] font-medium uppercase tracking-wide text-(--text-muted)">
              Товар поставщика
            </p>
            <template v-if="item.status === 'matched' && item.supplierName">
              <p class="mt-0.5 text-sm text-(--text-secondary) wrap-break-word">
                {{ item.supplierName }}
              </p>
              <span
                v-if="item.supplierSku"
                class="mt-1 inline-block rounded border border-(--border-subtle) bg-(--bg-elevated) px-1.5 py-0.5 text-[11px] font-mono text-(--text-muted)"
              >
                Арт. {{ item.supplierSku }}
              </span>
            </template>
            <p v-else class="mt-0.5 text-sm italic text-(--text-secondary)">
              Уточняется у поставщика
            </p>
          </div>
        </div>

        <dl class="mt-3 grid grid-cols-2 gap-3 border-t border-(--border-subtle) pt-3 text-xs">
          <div>
            <dt class="text-(--text-muted)">Количество</dt>
            <dd class="mt-0.5 font-medium text-(--text-primary) tabular-nums">
              {{ item.quantity }} {{ item.unit }}
            </dd>
          </div>
          <div class="text-right">
            <dt class="text-(--text-muted)">Цена за ед.</dt>
            <dd class="mt-0.5 font-medium text-(--text-primary) tabular-nums">
              {{
                item.unitPriceKopecks !== null
                  ? formatRublesFromKopecks(item.unitPriceKopecks)
                  : 'Уточняется'
              }}
            </dd>
          </div>
          <div>
            <dt class="text-(--text-muted)">Срок отгрузки</dt>
            <dd class="mt-0.5 text-(--text-secondary)">
              {{ item.shippingEta ?? 'Уточняется' }}
            </dd>
          </div>
          <div class="text-right">
            <dt class="text-(--text-muted)">Сумма</dt>
            <dd class="mt-0.5 text-sm font-semibold text-(--text-primary) tabular-nums">
              {{
                item.lineTotalKopecks !== null
                  ? formatRublesFromKopecks(item.lineTotalKopecks)
                  : 'Уточняется'
              }}
            </dd>
          </div>
        </dl>
      </article>
    </div>

    <!-- Итоговая строка под таблицей -->
    <div
      class="mt-4 flex flex-col gap-2 rounded-xl border border-(--border-subtle) bg-(--bg-elevated) px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
    >
      <p class="text-xs text-(--text-secondary)">
        Предварительный итог по {{ orderStore.matchedItemsCount }} оценённым позициям.
        Позиция №10 будет добавлена в расчёт после подтверждения цены.
      </p>
      <p class="text-base font-bold text-(--text-primary) whitespace-nowrap tabular-nums">
        {{ formatRublesFromKopecks(orderStore.order.totalKopecks) }}
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useOrderStore } from '../stores/OrderStore';
import type { ItemFilter } from '../types/order';
import { formatRublesFromKopecks } from '../utils/formatters';

const orderStore = useOrderStore();

const filterTabs = computed<Array<{ id: ItemFilter; label: string; count: number }>>(() => [
  { id: 'all', label: 'Все', count: orderStore.order.items.length },
  { id: 'matched', label: 'Подобранные', count: orderStore.matchedItemsCount },
  { id: 'pending', label: 'В ожидании', count: orderStore.pendingItemsCount },
]);

function resetFilters() {
  orderStore.itemFilter = 'all';
  orderStore.searchQuery = '';
}
</script>
