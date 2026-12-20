import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import rawOrderData from '../data/order.json';
import {
  DEMO_PRESETS,
  PAYMENT_STATUSES,
  PROCESSING_STAGES,
  getPaymentStatusMeta,
  getProcessingStageMeta,
} from '../data/statusModel';
import type {
  ActivityLogEntry,
  ItemFilter,
  OrderData,
  PaymentStatus,
  ProcessingStage,
} from '../types/order';
import { formatTimeNow } from '../utils/formatters';

const DEMO_STATE_STORAGE_KEY = 'buyer-portal-demo-state';

function isValidProcessingStage(value: unknown): value is ProcessingStage {
  return (
    typeof value === 'string' &&
    PROCESSING_STAGES.some((stage) => stage.id === value)
  );
}

function isValidPaymentStatus(value: unknown): value is PaymentStatus {
  return (
    typeof value === 'string' &&
    PAYMENT_STATUSES.some((status) => status.id === value)
  );
}

export const useOrderStore = defineStore('order', () => {
  const order = ref<OrderData>(rawOrderData as OrderData);

  const processingStage = ref<ProcessingStage>('partial_offer');
  const paymentStatus = ref<PaymentStatus>(order.value.paymentStatus);

  const itemFilter = ref<ItemFilter>('all');
  const searchQuery = ref('');

  const activityLog = ref<ActivityLogEntry[]>([
    {
      id: 'initial',
      timestamp: formatTimeNow(),
      message:
        'Загружено исходное состояние заявки №853933: 9 из 10 позиций подобраны, 1 ожидает подбора, счёт не оплачен.',
      processingStage: 'partial_offer',
      paymentStatus: order.value.paymentStatus,
    },
  ]);

  const currentStageMeta = computed(() =>
    getProcessingStageMeta(processingStage.value)
  );

  const currentPaymentMeta = computed(() =>
    getPaymentStatusMeta(paymentStatus.value)
  );

  const matchedItemsCount = computed(
    () => order.value.items.filter((item) => item.status === 'matched').length
  );

  const pendingItemsCount = computed(
    () => order.value.items.filter((item) => item.status === 'pending').length
  );

  const isPartialOrder = computed(() => pendingItemsCount.value > 0);

  const filteredItems = computed(() => {
    const query = searchQuery.value.trim().toLowerCase();

    return order.value.items.filter((item) => {
      if (itemFilter.value !== 'all' && item.status !== itemFilter.value) {
        return false;
      }

      if (!query) {
        return true;
      }

      const haystack = [
        item.clientName,
        item.supplierName ?? '',
        item.supplierSku ?? '',
        String(item.id),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  });

  function persistState() {
    try {
      localStorage.setItem(
        DEMO_STATE_STORAGE_KEY,
        JSON.stringify({
          processingStage: processingStage.value,
          paymentStatus: paymentStatus.value,
        })
      );
    } catch {
      // Ignore storage restrictions
    }

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('stage', processingStage.value);
      url.searchParams.set('payment', paymentStatus.value);
      window.history.replaceState({}, '', url.toString());
    }
  }

  function appendLog(message: string) {
    activityLog.value.unshift({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: formatTimeNow(),
      message,
      processingStage: processingStage.value,
      paymentStatus: paymentStatus.value,
    });
  }

  function setProcessingStage(stage: ProcessingStage) {
    if (processingStage.value === stage) {
      return;
    }
    processingStage.value = stage;
    const meta = getProcessingStageMeta(stage);
    appendLog(`Этап обработки изменён на «${meta.label}».`);
    persistState();
  }

  function setPaymentStatus(status: PaymentStatus) {
    if (paymentStatus.value === status) {
      return;
    }
    paymentStatus.value = status;
    const meta = getPaymentStatusMeta(status);
    appendLog(`Статус оплаты изменён на «${meta.label}».`);
    persistState();
  }

  function applyPreset(presetId: string) {
    const preset = DEMO_PRESETS.find((item) => item.id === presetId);
    if (!preset) {
      return;
    }
    const changed =
      processingStage.value !== preset.processingStage ||
      paymentStatus.value !== preset.paymentStatus;

    processingStage.value = preset.processingStage;
    paymentStatus.value = preset.paymentStatus;

    if (changed) {
      appendLog(`Применён демо-пресет «${preset.label}».`);
      persistState();
    }
  }

  function resetDemoState() {
    processingStage.value = 'partial_offer';
    paymentStatus.value = order.value.paymentStatus;
    itemFilter.value = 'all';
    searchQuery.value = '';
    appendLog('Состояние сброшено к исходным данным заявки №853933.');
    persistState();
  }

  function initFromEnvironment() {
    let restoredStage: ProcessingStage | null = null;
    let restoredPayment: PaymentStatus | null = null;

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const urlStage = params.get('stage');
      const urlPayment = params.get('payment');

      if (isValidProcessingStage(urlStage)) {
        restoredStage = urlStage;
      }
      if (isValidPaymentStatus(urlPayment)) {
        restoredPayment = urlPayment;
      }
    }

    if (!restoredStage || !restoredPayment) {
      try {
        const rawSaved = localStorage.getItem(DEMO_STATE_STORAGE_KEY);
        if (rawSaved) {
          const parsed = JSON.parse(rawSaved) as {
            processingStage?: unknown;
            paymentStatus?: unknown;
          };
          if (!restoredStage && isValidProcessingStage(parsed.processingStage)) {
            restoredStage = parsed.processingStage;
          }
          if (!restoredPayment && isValidPaymentStatus(parsed.paymentStatus)) {
            restoredPayment = parsed.paymentStatus;
          }
        }
      } catch {
        // Ignore malformed localStorage
      }
    }

    if (restoredStage) {
      processingStage.value = restoredStage;
    }
    if (restoredPayment) {
      paymentStatus.value = restoredPayment;
    }

    persistState();
  }

  return {
    order,
    processingStage,
    paymentStatus,
    itemFilter,
    searchQuery,
    activityLog,
    currentStageMeta,
    currentPaymentMeta,
    matchedItemsCount,
    pendingItemsCount,
    isPartialOrder,
    filteredItems,
    setProcessingStage,
    setPaymentStatus,
    applyPreset,
    resetDemoState,
    initFromEnvironment,
  };
});
