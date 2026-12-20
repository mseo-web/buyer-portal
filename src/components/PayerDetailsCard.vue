<template>
  <section
    aria-label="Реквизиты плательщика"
    class="rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-5 shadow-(--shadow-card) sm:p-6"
  >
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-(--border-subtle) pb-3">
      <div>
        <h2 class="text-base font-semibold text-(--text-primary)">
          Реквизиты покупателя / плательщика
        </h2>
        <p class="mt-0.5 text-xs text-(--text-muted)">
          {{ orderStore.order.payer.note }}
        </p>
      </div>
      <span
        v-if="orderStore.order.payer.isFictional"
        class="inline-flex items-center rounded-full border border-(--status-neutral-border) bg-(--status-neutral-bg) px-2.5 py-0.5 text-[11px] font-medium text-(--status-neutral-text)"
      >
        Учебные данные
      </span>
    </div>

    <dl class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      <div class="lg:col-span-2">
        <dt class="text-xs font-medium text-(--text-muted)">Организация</dt>
        <dd class="mt-1 text-sm font-semibold text-(--text-primary) wrap-break-word">
          {{ orderStore.order.payer.name }}
        </dd>
      </div>

      <div>
        <dt class="text-xs font-medium text-(--text-muted)">ИНН / КПП</dt>
        <dd class="mt-1 text-sm font-medium text-(--text-primary) tabular-nums">
          {{ orderStore.order.payer.inn }} / {{ orderStore.order.payer.kpp }}
        </dd>
      </div>

      <div>
        <dt class="text-xs font-medium text-(--text-muted)">Email для документов</dt>
        <dd class="mt-1 text-sm font-medium text-(--text-primary) break-all">
          {{ orderStore.order.payer.email }}
        </dd>
      </div>

      <div>
        <dt class="text-xs font-medium text-(--text-muted)">Адрес</dt>
        <dd class="mt-1 text-sm text-(--text-secondary) wrap-break-word">
          {{ orderStore.order.payer.address }}
        </dd>
      </div>
    </dl>
  </section>
</template>

<script setup lang="ts">
import { useOrderStore } from '../stores/OrderStore';

const orderStore = useOrderStore();
</script>
