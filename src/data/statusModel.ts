import type {
  DemoPreset,
  PaymentStatus,
  PaymentStatusMeta,
  ProcessingStage,
  ProcessingStageMeta,
} from '../types/order';

export const PROCESSING_STAGES: ProcessingStageMeta[] = [
  {
    id: 'received',
    stepNumber: 1,
    label: 'Заявка получена',
    shortLabel: 'Получена',
    whatHappensNow: 'Заявка зарегистрирована в системе и передана ответственному менеджеру.',
    whatHappensNext: 'Менеджер проверит номенклатуру и начнёт подбор товаров у поставщиков.',
    actionRequired: false,
    actionText: 'Действий от вас пока не требуется',
  },
  {
    id: 'matching',
    stepNumber: 2,
    label: 'Подбор товаров',
    shortLabel: 'Подбор',
    whatHappensNow: 'Менеджер уточняет наличие, цены и сроки отгрузки у поставщиков.',
    whatHappensNext: 'По мере получения ответов позиции будут появляться в предложении с ценами.',
    actionRequired: false,
    actionText: 'Идёт подбор позиций, ожидайте обновления',
  },
  {
    id: 'partial_offer',
    stepNumber: 3,
    label: 'Частично подобрана · 9 из 10',
    shortLabel: '9 из 10 позиций',
    whatHappensNow:
      'Подобраны 9 из 10 позиций на сумму 131 786 ₽. Позиция №10 («Тройник DN160/110 45°») ожидает ответа поставщика.',
    whatHappensNext:
      'Когда поставщик подтвердит стоимость 10-й позиции, мы обновим итоговую сумму и сформируем финальный счёт.',
    actionRequired: false,
    actionText: 'Можно скачать предварительный счёт или дождаться полной комплектации',
  },
  {
    id: 'ready_for_approval',
    stepNumber: 4,
    label: 'Предложение готово · 10 из 10',
    shortLabel: 'Готово',
    whatHappensNow: 'Все позиции заявки оценены, итоговая сумма и сроки отгрузки зафиксированы.',
    whatHappensNext: 'После вашей проверки и оплаты счёта заказ будет передан в комплектацию.',
    actionRequired: true,
    actionText: 'Требуется проверка состава заказа и оплата счёта',
  },
  {
    id: 'shipping',
    stepNumber: 5,
    label: 'Передана в отгрузку',
    shortLabel: 'Отгрузка',
    whatHappensNow: 'Заказ передан на склад и комплектуется к отгрузке согласно срокам позиций.',
    whatHappensNext: 'Менеджер направит документы на отгрузку и уведомит о готовности к получению.',
    actionRequired: false,
    actionText: 'Заказ в работе на складе',
  },
];

export const PAYMENT_STATUSES: PaymentStatusMeta[] = [
  {
    id: 'unpaid',
    label: 'Не оплачен',
    description: 'Оплата по заявке ещё не поступала.',
    actionRequired: false,
    actionText: 'Оплатите счёт после согласования состава заказа',
  },
  {
    id: 'invoice_issued',
    label: 'Счёт выставлен',
    description: 'Сформирован счёт DEMO-853933. Ожидается поступление оплаты от плательщика.',
    actionRequired: true,
    actionText: 'Скачайте PDF-счёт и проведите оплату',
  },
  {
    id: 'paid',
    label: 'Оплачен',
    description: 'Оплата подтверждена бухгалтерией. Возможна отгрузка согласованных позиций.',
    actionRequired: false,
    actionText: 'Оплата получена, действий по оплате не требуется',
  },
];

export const DEMO_PRESETS: DemoPreset[] = [
  {
    id: 'default_partial',
    label: '9 из 10 · Не оплачен',
    description: 'Базовое состояние из учебной заявки',
    processingStage: 'partial_offer',
    paymentStatus: 'unpaid',
  },
  {
    id: 'partial_invoiced',
    label: '9 из 10 · Счёт выставлен',
    description: 'Предварительный счёт выставлен до оценки 10-й позиции',
    processingStage: 'partial_offer',
    paymentStatus: 'invoice_issued',
  },
  {
    id: 'ready_invoiced',
    label: '10 из 10 · Счёт выставлен',
    description: 'Все позиции подобраны, ожидается оплата',
    processingStage: 'ready_for_approval',
    paymentStatus: 'invoice_issued',
  },
  {
    id: 'shipping_paid',
    label: 'Отгрузка · Оплачен',
    description: 'Заказ оплачен и передан в комплектацию',
    processingStage: 'shipping',
    paymentStatus: 'paid',
  },
];

export function getProcessingStageMeta(stage: ProcessingStage): ProcessingStageMeta {
  return (
    PROCESSING_STAGES.find((item) => item.id === stage) ??
    PROCESSING_STAGES[2]!
  );
}

export function getPaymentStatusMeta(status: PaymentStatus): PaymentStatusMeta {
  return (
    PAYMENT_STATUSES.find((item) => item.id === status) ??
    PAYMENT_STATUSES[0]!
  );
}
