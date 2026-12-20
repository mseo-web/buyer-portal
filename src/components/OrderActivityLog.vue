<template>
  <section
    aria-label="Журнал переключений демо-состояний"
    class="rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-5 shadow-(--shadow-card) sm:p-6"
  >
    <div class="flex flex-col gap-1 border-b border-(--border-subtle) pb-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-base font-semibold text-(--text-primary)">
          Журнал локальных событий
        </h2>
        <p class="mt-0.5 text-xs text-(--text-muted)">
          Переключение статусов работает локально в браузере и не сохраняется на сервере.
        </p>
      </div>
      <span class="text-xs font-medium text-(--text-muted)">
        Записей: {{ orderStore.activityLog.length }}
      </span>
    </div>

    <ul class="mt-3 max-h-60 space-y-2 overflow-y-auto pr-1">
      <li
        v-for="entry in orderStore.activityLog"
        :key="entry.id"
        class="flex flex-col gap-1 rounded-xl border border-(--border-subtle) bg-(--bg-subtle) px-3.5 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between"
      >
        <span class="text-(--text-primary)">{{ entry.message }}</span>
        <span class="shrink-0 font-mono text-[11px] text-(--text-muted) tabular-nums">
          {{ entry.timestamp }}
        </span>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { useOrderStore } from '../stores/OrderStore';

const orderStore = useOrderStore();
</script>
