<template>
  <section
    aria-label="Демо-переключатель состояний заявки"
    class="rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-4 shadow-(--shadow-card) sm:p-5"
  >
    <div class="flex flex-col gap-4">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div class="flex items-center gap-2">
            <span
              class="inline-flex h-2 w-2 rounded-full bg-(--accent-primary)"
              aria-hidden="true"
            ></span>
            <h2 class="text-sm font-semibold text-(--text-primary)">
              Демо-режим состояний
            </h2>
          </div>
          <p class="mt-1 text-xs text-(--text-secondary)">
            Переключайте этап обработки и статус оплаты независимо, чтобы оценить поведение интерфейса.
            <span class="text-(--text-muted)">
              Переключение статусов работает локально в браузере и не сохраняется на сервере.
            </span>
          </p>
        </div>

        <button
          type="button"
          @click="orderStore.resetDemoState()"
          class="inline-flex items-center gap-1.5 rounded-lg border border-(--border-subtle) bg-(--bg-elevated) px-3 py-1.5 text-xs font-medium text-(--text-secondary) hover:border-(--border-strong) hover:text-(--text-primary) cursor-pointer"
        >
          Сбросить к исходному
        </button>
      </div>

      <!-- Быстрые пресеты -->
      <div class="flex flex-wrap gap-2">
        <button
          v-for="preset in DEMO_PRESETS"
          :key="preset.id"
          type="button"
          @click="orderStore.applyPreset(preset.id)"
          :title="preset.description"
          class="rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer"
          :class="
            isPresetActive(preset)
              ? 'border-(--accent-primary) bg-(--accent-soft) text-(--accent-primary)'
              : 'border-(--border-subtle) bg-(--bg-elevated) text-(--text-secondary) hover:border-(--border-strong) hover:text-(--text-primary)'
          "
        >
          {{ preset.label }}
        </button>
      </div>

      <!-- Независимые селекторы -->
      <div class="grid grid-cols-1 gap-3 border-t border-(--border-subtle) pt-3 sm:grid-cols-2">
        <label class="flex flex-col gap-1.5">
          <span class="text-xs font-medium text-(--text-secondary)">
            Этап обработки заявки
          </span>
          <select
            :value="orderStore.processingStage"
            @change="onStageChange"
            class="rounded-xl border border-(--border-subtle) bg-(--bg-elevated) px-3 py-2 text-sm text-(--text-primary) hover:border-(--border-strong)"
          >
            <option
              v-for="stage in PROCESSING_STAGES"
              :key="stage.id"
              :value="stage.id"
            >
              {{ stage.stepNumber }}. {{ stage.label }}
            </option>
          </select>
        </label>

        <label class="flex flex-col gap-1.5">
          <span class="text-xs font-medium text-(--text-secondary)">
            Статус оплаты (независимый контур)
          </span>
          <select
            :value="orderStore.paymentStatus"
            @change="onPaymentChange"
            class="rounded-xl border border-(--border-subtle) bg-(--bg-elevated) px-3 py-2 text-sm text-(--text-primary) hover:border-(--border-strong)"
          >
            <option
              v-for="status in PAYMENT_STATUSES"
              :key="status.id"
              :value="status.id"
            >
              {{ status.label }}
            </option>
          </select>
        </label>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  DEMO_PRESETS,
  PAYMENT_STATUSES,
  PROCESSING_STAGES,
} from '../data/statusModel';
import { useOrderStore } from '../stores/OrderStore';
import type { DemoPreset, PaymentStatus, ProcessingStage } from '../types/order';

const orderStore = useOrderStore();

function isPresetActive(preset: DemoPreset): boolean {
  return (
    orderStore.processingStage === preset.processingStage &&
    orderStore.paymentStatus === preset.paymentStatus
  );
}

function onStageChange(event: Event) {
  const target = event.target as HTMLSelectElement;
  orderStore.setProcessingStage(target.value as ProcessingStage);
}

function onPaymentChange(event: Event) {
  const target = event.target as HTMLSelectElement;
  orderStore.setPaymentStatus(target.value as PaymentStatus);
}
</script>
