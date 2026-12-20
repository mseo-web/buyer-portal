<template>
  <section
    aria-label="Сводка по заявке и счёту"
    class="grid grid-cols-1 gap-4 md:grid-cols-3"
  >
    <!-- Итоговая сумма -->
    <div
      class="flex flex-col justify-between rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-5 shadow-(--shadow-card)"
    >
      <div>
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-(--text-muted)">
            Итог по оценённым позициям
          </span>
          <span
            class="inline-flex items-center rounded-full border border-(--status-warning-border) bg-(--status-warning-bg) px-2.5 py-0.5 text-[11px] font-semibold text-(--status-warning-text)"
          >
            Предварительно
          </span>
        </div>
        <p class="mt-2 text-3xl font-bold tracking-tight text-(--text-primary)">
          {{ formattedTotal }}
        </p>
      </div>
      <p class="mt-3 text-xs leading-relaxed text-(--text-secondary)">
        Сумма рассчитана по {{ orderStore.matchedItemsCount }} из {{ orderStore.order.totalCount }} позиций.
        После оценки позиции №10 («Тройник DN160/110 45°») итог изменится.
      </p>
    </div>

    <!-- Прогресс подбора и сроки -->
    <div
      class="flex flex-col justify-between rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-5 shadow-(--shadow-card)"
    >
      <div>
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-(--text-muted)">
            Комплектация заявки
          </span>
          <span class="text-xs font-semibold text-(--text-primary)">
            {{ orderStore.order.processedCount }} из {{ orderStore.order.totalCount }}
          </span>
        </div>

        <div class="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-(--bg-elevated)">
          <div
            class="h-full rounded-full bg-(--accent-primary) transition-all duration-300"
            :style="{ width: `${progressPercent}%` }"
          ></div>
        </div>

        <p class="mt-3 text-sm font-medium text-(--text-primary)">
          Отгрузка: 2–7 рабочих дней после оплаты
        </p>
      </div>
      <p class="mt-2 text-xs leading-relaxed text-(--text-secondary)">
        Позиции 1–7: 2–3 рабочих дня; позиции 8–9: 5–7 рабочих дней. Срок по 10-й позиции уточняется у поставщика.
      </p>
    </div>

    <!-- Скачивание счёта -->
    <div
      class="flex flex-col justify-between rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-5 shadow-(--shadow-card)"
    >
      <div>
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-(--text-muted)">
            Счёт на оплату
          </span>
          <span
            class="inline-flex items-center rounded-full border border-(--border-subtle) bg-(--bg-elevated) px-2.5 py-0.5 text-[11px] font-medium text-(--text-secondary)"
          >
            {{ orderStore.order.invoice.number }}
          </span>
        </div>
        <p class="mt-2 text-sm font-medium text-(--text-primary)">
          Документ доступен для скачивания в формате PDF
        </p>
        <p class="mt-1 text-xs text-(--text-secondary)">
          {{ orderStore.order.invoice.note }}
        </p>
      </div>

      <div class="mt-4">
        <a
          :href="orderStore.order.invoice.url"
          :download="orderStore.order.invoice.filename"
          class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-(--accent-primary) px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-(--accent-primary-hover) active:scale-[0.99]"
        >
          <svg
            class="h-4 w-4 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          <span>Скачать счёт ({{ orderStore.order.invoice.filename }})</span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useOrderStore } from '../stores/OrderStore';
import { formatRublesFromKopecks } from '../utils/formatters';

const orderStore = useOrderStore();

const formattedTotal = computed(() =>
  formatRublesFromKopecks(orderStore.order.totalKopecks)
);

const progressPercent = computed(() =>
  Math.round(
    (orderStore.order.processedCount / orderStore.order.totalCount) * 100
  )
);
</script>
