export interface Product {
  id: string;
  name: string;
  category: string;
  purchasePrice: number;
  purchaseDate: string;
  expectedLifespan: number;
  status: 'active' | 'retired';
  notes?: string;
  emoji: string;
  createdAt: string;
  updatedAt: string;
}

export interface Statistics {
  totalInvestment: number;
  currentValue: number;
  activeCount: number;
  retiredCount: number;
  totalDaysUsed: number;
  depreciationAmount: number;
  depreciationRate: number;
}

export type SortField = 'purchaseDate' | 'purchasePrice' | 'daysUsed' | 'currentValue';
export type SortOrder = 'asc' | 'desc';
export type FilterStatus = 'all' | 'active' | 'retired';

export const CATEGORIES = [
  { name: '手机', emoji: '📱' },
  { name: '电脑', emoji: '💻' },
  { name: '平板', emoji: '📟' },
  { name: '耳机', emoji: '🎧' },
  { name: '相机', emoji: '📷' },
  { name: '手表', emoji: '⌚' },
  { name: '游戏机', emoji: '🎮' },
  { name: '键盘', emoji: '⌨️' },
  { name: '显示器', emoji: '🖥️' },
  { name: '其他', emoji: '📦' },
];
