export function formatRublesFromKopecks(kopecks: number): string {
  const rubles = kopecks / 100;
  const hasKopecks = kopecks % 100 !== 0;

  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: hasKopecks ? 2 : 0,
    maximumFractionDigits: hasKopecks ? 2 : 0,
  }).format(rubles);
}

export function formatTimeNow(): string {
  return new Intl.DateTimeFormat('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(new Date());
}
