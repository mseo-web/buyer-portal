<template>
  <footer class="mt-12 border-t border-(--border-subtle) bg-(--bg-surface)">
    <div
      class="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-(--text-secondary) sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"
    >
      <p>
        Кабинет покупателя · Заявка №{{ orderStore.order.number }} ·
        {{ orderStore.order.payer.name }}
      </p>
      <p class="text-(--text-muted)">
        {{ orderStore.order.payer.note }} {{ orderStore.order.invoice.note }}
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useOrderStore } from '../stores/OrderStore';

const orderStore = useOrderStore();
</script>
