import type { Product, Statistics } from '@/types';

export function calculateDaysUsed(purchaseDate: string): number {
  const purchase = new Date(purchaseDate);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - purchase.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function calculateCurrentValue(product: Product): number {
  const daysUsed = calculateDaysUsed(product.purchaseDate);
  const monthsUsed = daysUsed / 30;
  const monthlyDepreciation = 1 / product.expectedLifespan;
  const depreciation = Math.min(1, monthsUsed * monthlyDepreciation);
  const residualValue = product.purchasePrice * 0.1;
  const currentValue = product.purchasePrice * (1 - depreciation);
  return Math.max(residualValue, Math.round(currentValue));
}

export function calculateDepreciationRate(product: Product): number {
  const currentValue = calculateCurrentValue(product);
  const depreciation = product.purchasePrice - currentValue;
  return Math.round((depreciation / product.purchasePrice) * 100);
}

export function calculateUsageProgress(product: Product): number {
  const daysUsed = calculateDaysUsed(product.purchaseDate);
  const totalDays = product.expectedLifespan * 30;
  return Math.min(100, Math.round((daysUsed / totalDays) * 100));
}

export function calculateStatistics(products: Product[]): Statistics {
  const totalInvestment = products.reduce((sum, p) => sum + p.purchasePrice, 0);
  const currentValue = products.reduce((sum, p) => sum + calculateCurrentValue(p), 0);
  const activeCount = products.filter(p => p.status === 'active').length;
  const retiredCount = products.filter(p => p.status === 'retired').length;
  const totalDaysUsed = products.reduce((sum, p) => sum + calculateDaysUsed(p.purchaseDate), 0);
  const depreciationAmount = totalInvestment - currentValue;
  const depreciationRate = totalInvestment > 0 ? Math.round((depreciationAmount / totalInvestment) * 100) : 0;

  return {
    totalInvestment,
    currentValue,
    activeCount,
    retiredCount,
    totalDaysUsed,
    depreciationAmount,
    depreciationRate,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
