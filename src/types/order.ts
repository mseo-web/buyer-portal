export type OrderItemStatus = 'matched' | 'pending';

export type ProcessingStage =
  | 'received'
  | 'matching'
  | 'partial_offer'
  | 'ready_for_approval'
  | 'shipping';

export type PaymentStatus = 'unpaid' | 'invoice_issued' | 'paid';

export type ItemFilter = 'all' | 'matched' | 'pending';

export interface PayerInfo {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
}

export interface InvoiceInfo {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
}

export interface OrderItem {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: OrderItemStatus;
}

export interface OrderData {
  number: string;
  paymentStatus: PaymentStatus;
  processedCount: number;
  totalCount: number;
  currency: string;
  totalKopecks: number;
  payer: PayerInfo;
  invoice: InvoiceInfo;
  items: OrderItem[];
  processingNote: string;
}

export interface ProcessingStageMeta {
  id: ProcessingStage;
  stepNumber: number;
  label: string;
  shortLabel: string;
  whatHappensNow: string;
  whatHappensNext: string;
  actionRequired: boolean;
  actionText: string;
}

export interface PaymentStatusMeta {
  id: PaymentStatus;
  label: string;
  description: string;
  actionRequired: boolean;
  actionText: string;
}

export interface DemoPreset {
  id: string;
  label: string;
  description: string;
  processingStage: ProcessingStage;
  paymentStatus: PaymentStatus;
}

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  message: string;
  processingStage: ProcessingStage;
  paymentStatus: PaymentStatus;
}
