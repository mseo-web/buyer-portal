<template>
  <header
    class="sticky top-0 z-40 border-b border-(--border-subtle) bg-(--bg-surface)/95 backdrop-blur-md"
  >
    <div
      class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8"
    >
      <div class="flex items-center gap-3 min-w-0">
        <router-link
          to="/"
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--accent-soft) text-(--accent-primary) border border-(--border-subtle) font-bold text-sm"
          aria-label="На главную страницу заявки"
        >
          B2B
        </router-link>
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-xs font-medium uppercase tracking-wider text-(--text-muted)">
              Кабинет покупателя
            </span>
            <span
              class="inline-flex items-center rounded-full border border-(--border-subtle) bg-(--bg-elevated) px-2 py-0.5 text-[11px] font-medium text-(--text-secondary)"
            >
              Демо-прототип
            </span>
          </div>
          <h1 class="truncate text-base font-semibold text-(--text-primary) sm:text-lg">
            Заявка №{{ orderStore.order.number }}
          </h1>
        </div>
      </div>

      <div class="flex items-center gap-2 sm:gap-3">
        <a
          :href="orderStore.order.invoice.url"
          :download="orderStore.order.invoice.filename"
          class="inline-flex items-center gap-2 rounded-xl bg-(--accent-primary) px-3.5 py-2 text-sm font-medium text-white shadow-sm hover:bg-(--accent-primary-hover) active:scale-[0.99]"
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
          <span class="hidden xs:inline">Скачать счёт PDF</span>
          <span class="xs:hidden">Счёт PDF</span>
        </a>

        <button
          type="button"
          @click="themeStore.toggleTheme()"
          class="inline-flex items-center gap-2 rounded-xl border border-(--border-subtle) bg-(--bg-elevated) px-3 py-2 text-sm font-medium text-(--text-primary) hover:border-(--border-strong) cursor-pointer"
          :aria-label="themeStore.isDark ? 'Включить светлую тему Бумага' : 'Включить тёмную тему'"
        >
          <span
            class="h-2.5 w-2.5 rounded-full"
            :class="themeStore.isDark ? 'bg-indigo-400' : 'bg-amber-500'"
            aria-hidden="true"
          ></span>
          <span>{{ themeStore.isDark ? 'Тёмная' : 'Бумага' }}</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useOrderStore } from '../stores/OrderStore';
import { useThemeStore } from '../stores/ThemeStore';

const orderStore = useOrderStore();
const themeStore = useThemeStore();
</script>
