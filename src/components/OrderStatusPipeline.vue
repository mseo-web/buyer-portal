<template>
  <section
    aria-label="Статус обработки и оплаты заявки"
    class="rounded-2xl border border-(--border-subtle) bg-(--bg-surface) p-5 shadow-(--shadow-card) sm:p-6"
  >
    <div class="flex flex-col gap-6">
      <!-- Заголовок и индикатор действия покупателя -->
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span class="text-xs font-medium uppercase tracking-wider text-(--text-muted)">
            Текущее состояние заявки
          </span>
          <h2 class="mt-1 text-xl font-bold text-(--text-primary)">
            {{ orderStore.currentStageMeta.label }}
          </h2>
        </div>

        <div
          class="inline-flex items-center gap-2 self-start rounded-xl border px-3.5 py-2 text-xs font-semibold sm:self-auto"
          :class="actionBadgeClasses"
        >
          <span
            class="h-2 w-2 rounded-full shrink-0"
            :class="actionDotClasses"
            aria-hidden="true"
          ></span>
          <span>{{ combinedActionText }}</span>
        </div>
      </div>

      <!-- Прогресс по этапам обработки -->
      <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        <button
          v-for="stage in PROCESSING_STAGES"
          :key="stage.id"
          type="button"
          @click="orderStore.setProcessingStage(stage.id)"
          class="group flex flex-col justify-between rounded-xl border p-3 text-left cursor-pointer"
          :class="getStepClasses(stage.stepNumber)"
        >
          <div class="flex items-center justify-between gap-2">
            <span
              class="inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold"
              :class="getStepNumberClasses(stage.stepNumber)"
            >
              <template v-if="stage.stepNumber < currentStepNumber">✓</template>
              <template v-else>{{ stage.stepNumber }}</template>
            </span>
            <span
              v-if="stage.id === orderStore.processingStage"
              class="text-[11px] font-semibold uppercase tracking-wide text-(--accent-primary)"
            >
              Сейчас
            </span>
            <span
              v-else-if="stage.stepNumber < currentStepNumber"
              class="text-[11px] font-medium text-(--status-success-text)"
            >
              Пройден
            </span>
          </div>
          <span class="mt-2.5 text-xs font-semibold leading-snug text-(--text-primary)">
            {{ stage.shortLabel }}
          </span>
        </button>
      </div>

      <!-- Что происходит сейчас / что будет дальше + отдельный контур оплаты -->
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div
          class="rounded-xl border border-(--border-subtle) bg-(--bg-subtle) p-4 lg:col-span-2"
        >
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <h3 class="text-xs font-semibold uppercase tracking-wider text-(--text-muted)">
                Что происходит сейчас
              </h3>
              <p class="mt-1.5 text-sm leading-relaxed text-(--text-primary)">
                {{ orderStore.currentStageMeta.whatHappensNow }}
              </p>
            </div>
            <div>
              <h3 class="text-xs font-semibold uppercase tracking-wider text-(--text-muted)">
                Что будет дальше
              </h3>
              <p class="mt-1.5 text-sm leading-relaxed text-(--text-secondary)">
                {{ orderStore.currentStageMeta.whatHappensNext }}
              </p>
            </div>
          </div>
        </div>

        <!-- Отдельный блок статуса оплаты -->
        <div
          class="flex flex-col justify-between rounded-xl border border-(--border-subtle) bg-(--bg-subtle) p-4"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold uppercase tracking-wider text-(--text-muted)">
                Оплата
              </span>
              <span
                class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold"
                :class="paymentBadgeClasses"
              >
                {{ orderStore.currentPaymentMeta.label }}
              </span>
            </div>
            <p class="mt-2 text-sm leading-relaxed text-(--text-secondary)">
              {{ orderStore.currentPaymentMeta.description }}
            </p>
          </div>
          <p class="mt-3 text-xs font-medium text-(--text-muted)">
            Счёт {{ orderStore.order.invoice.number }} · {{ orderStore.currentPaymentMeta.actionText }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { PROCESSING_STAGES } from '../data/statusModel';
import { useOrderStore } from '../stores/OrderStore';

const orderStore = useOrderStore();

const currentStepNumber = computed(() => orderStore.currentStageMeta.stepNumber);

const requiresBuyerAction = computed(
  () =>
    orderStore.currentStageMeta.actionRequired ||
    orderStore.currentPaymentMeta.actionRequired
);

const combinedActionText = computed(() => {
  if (orderStore.paymentStatus === 'paid') {
    return orderStore.currentStageMeta.actionText;
  }
  if (orderStore.currentPaymentMeta.actionRequired) {
    return orderStore.currentPaymentMeta.actionText;
  }
  return orderStore.currentStageMeta.actionText;
});

const actionBadgeClasses = computed(() => {
  if (orderStore.paymentStatus === 'paid') {
    return 'border-(--status-success-border) bg-(--status-success-bg) text-(--status-success-text)';
  }
  if (requiresBuyerAction.value) {
    return 'border-(--status-warning-border) bg-(--status-warning-bg) text-(--status-warning-text)';
  }
  return 'border-(--status-info-border) bg-(--status-info-bg) text-(--status-info-text)';
});

const actionDotClasses = computed(() => {
  if (orderStore.paymentStatus === 'paid') {
    return 'bg-(--status-success-text)';
  }
  if (requiresBuyerAction.value) {
    return 'bg-(--status-warning-text)';
  }
  return 'bg-(--status-info-text)';
});

const paymentBadgeClasses = computed(() => {
  if (orderStore.paymentStatus === 'paid') {
    return 'border-(--status-success-border) bg-(--status-success-bg) text-(--status-success-text)';
  }
  if (orderStore.paymentStatus === 'invoice_issued') {
    return 'border-(--status-warning-border) bg-(--status-warning-bg) text-(--status-warning-text)';
  }
  return 'border-(--status-neutral-border) bg-(--status-neutral-bg) text-(--status-neutral-text)';
});

function getStepClasses(stepNumber: number): string {
  if (stepNumber === currentStepNumber.value) {
    return 'border-(--accent-primary) bg-(--accent-soft)';
  }
  if (stepNumber < currentStepNumber.value) {
    return 'border-(--status-success-border) bg-(--bg-elevated) hover:border-(--border-strong)';
  }
  return 'border-(--border-subtle) bg-(--bg-elevated) opacity-80 hover:opacity-100 hover:border-(--border-strong)';
}

function getStepNumberClasses(stepNumber: number): string {
  if (stepNumber === currentStepNumber.value) {
    return 'bg-(--accent-primary) text-white';
  }
  if (stepNumber < currentStepNumber.value) {
    return 'bg-(--status-success-bg) text-(--status-success-text) border border-(--status-success-border)';
  }
  return 'bg-(--bg-surface) text-(--text-muted) border border-(--border-subtle)';
}
</script>
