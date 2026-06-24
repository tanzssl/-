import { Edit2, Trash2, Power, PowerOff } from 'lucide-react';
import type { Product } from '@/types';
import {
  calculateDaysUsed,
  calculateCurrentValue,
  calculateUsageProgress,
  calculateDepreciationRate,
  formatCurrency,
  formatDate,
} from '@/utils/calculator';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
  index: number;
}

export default function ProductCard({
  product,
  onEdit,
  onDelete,
  onToggleStatus,
  index,
}: ProductCardProps) {
  const daysUsed = calculateDaysUsed(product.purchaseDate);
  const currentValue = calculateCurrentValue(product);
  const progress = calculateUsageProgress(product);
  const depreciationRate = calculateDepreciationRate(product);
  const isActive = product.status === 'active';

  const getProgressColor = () => {
    if (progress < 50) return 'bg-emerald-500';
    if (progress < 80) return 'bg-amber-500';
    return 'bg-red-500';
  };

  return (
    <div
      className={cn(
        'group relative bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden animate-slide-up',
        !isActive && 'opacity-75'
      )}
      style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'both' }}
    >
      <div
        className={cn(
          'absolute top-0 left-0 right-0 h-1',
          isActive ? 'bg-gradient-to-r from-emerald-400 to-teal-500' : 'bg-gradient-to-r from-gray-400 to-gray-500'
        )}
      />

      <div className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                'w-14 h-14 rounded-xl flex items-center justify-center text-3xl',
                isActive
                  ? 'bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/30 dark:to-primary-800/30'
                  : 'bg-gray-100 dark:bg-gray-700'
              )}
            >
              {product.emoji}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-lg leading-tight">
                {product.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{product.category}</p>
            </div>
          </div>

          <span
            className={cn(
              'px-3 py-1 rounded-full text-xs font-medium',
              isActive
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
            )}
          >
            {isActive ? '在役' : '已退役'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">购买价格</p>
            <p className="font-semibold text-gray-900 dark:text-white">
              {formatCurrency(product.purchasePrice)}
            </p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">当前价值</p>
            <p className="font-semibold text-amber-600 dark:text-amber-400">
              {formatCurrency(currentValue)}
            </p>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-300">使用进度</span>
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {daysUsed} 天 / {product.expectedLifespan} 月
            </span>
          </div>
          <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className={cn('h-full rounded-full transition-all duration-500', getProgressColor())}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              已折旧 {depreciationRate}%
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {formatDate(product.purchaseDate)}
            </p>
          </div>
        </div>

        {product.notes && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">
            💡 {product.notes}
          </p>
        )}

        <div className="flex items-center gap-2 pt-3 border-t border-gray-100 dark:border-gray-700">
          <button
            onClick={() => onToggleStatus(product.id)}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-sm font-medium transition-all',
              isActive
                ? 'text-amber-600 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-900/20'
                : 'text-emerald-600 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-900/20'
            )}
          >
            {isActive ? <PowerOff className="w-4 h-4" /> : <Power className="w-4 h-4" />}
            {isActive ? '退役' : '启用'}
          </button>
          <button
            onClick={() => onEdit(product)}
            className="flex items-center justify-center p-2 rounded-xl text-primary-600 hover:bg-primary-50 dark:text-primary-400 dark:hover:bg-primary-900/20 transition-all"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(product.id)}
            className="flex items-center justify-center p-2 rounded-xl text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition-all"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
