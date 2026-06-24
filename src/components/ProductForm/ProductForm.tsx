import { useState, useEffect } from 'react';
import type { Product } from '@/types';
import { CATEGORIES } from '@/types';
import {
  calculateDaysUsed,
  calculateCurrentValue,
  formatCurrency,
} from '@/utils/calculator';
import { cn } from '@/lib/utils';

interface ProductFormProps {
  product?: Product | null;
  onSubmit: (data: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
}

export default function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  const isEditing = !!product;

  const [formData, setFormData] = useState({
    name: '',
    category: '手机',
    purchasePrice: 0,
    purchaseDate: new Date().toISOString().split('T')[0],
    expectedLifespan: 24,
    status: 'active' as 'active' | 'retired',
    notes: '',
    emoji: '📱',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        category: product.category,
        purchasePrice: product.purchasePrice,
        purchaseDate: product.purchaseDate,
        expectedLifespan: product.expectedLifespan,
        status: product.status,
        notes: product.notes || '',
        emoji: product.emoji,
      });
    }
  }, [product]);

  const daysUsed = calculateDaysUsed(formData.purchaseDate);
  const currentValue = calculateCurrentValue({
    ...formData,
    id: 'temp',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = '请输入产品名称';
    }
    if (!formData.purchasePrice || formData.purchasePrice <= 0) {
      newErrors.purchasePrice = '请输入有效的购买价格';
    }
    if (!formData.purchaseDate) {
      newErrors.purchaseDate = '请选择购买日期';
    }
    if (!formData.expectedLifespan || formData.expectedLifespan <= 0) {
      newErrors.expectedLifespan = '请输入有效的预计使用寿命';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        ...formData,
        purchasePrice: Number(formData.purchasePrice),
        expectedLifespan: Number(formData.expectedLifespan),
      });
    }
  };

  const handleCategoryChange = (category: string) => {
    const cat = CATEGORIES.find((c) => c.name === category);
    setFormData((prev) => ({
      ...prev,
      category,
      emoji: cat?.emoji || '📦',
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          产品名称 <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="例如：iPhone 15 Pro"
          className={cn(
            'w-full px-4 py-3 rounded-xl border bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all focus:outline-none focus:ring-2',
            errors.name
              ? 'border-red-300 focus:ring-red-500'
              : 'border-gray-200 dark:border-gray-600 focus:ring-primary-500 focus:border-transparent'
          )}
        />
        {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          产品类别
        </label>
        <div className="grid grid-cols-5 gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => handleCategoryChange(cat.name)}
              className={cn(
                'flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all',
                formData.category === cat.name
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
              )}
            >
              <span className="text-2xl">{cat.emoji}</span>
              <span className="text-xs text-gray-600 dark:text-gray-400">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            购买价格 (元) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={formData.purchasePrice || ''}
            onChange={(e) => setFormData({ ...formData, purchasePrice: Number(e.target.value) })}
            placeholder="7999"
            className={cn(
              'w-full px-4 py-3 rounded-xl border bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all focus:outline-none focus:ring-2',
              errors.purchasePrice
                ? 'border-red-300 focus:ring-red-500'
                : 'border-gray-200 dark:border-gray-600 focus:ring-primary-500 focus:border-transparent'
            )}
          />
          {errors.purchasePrice && (
            <p className="mt-1 text-sm text-red-500">{errors.purchasePrice}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            购买日期 <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={formData.purchaseDate}
            onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
            className={cn(
              'w-full px-4 py-3 rounded-xl border bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all focus:outline-none focus:ring-2',
              errors.purchaseDate
                ? 'border-red-300 focus:ring-red-500'
                : 'border-gray-200 dark:border-gray-600 focus:ring-primary-500 focus:border-transparent'
            )}
          />
          {errors.purchaseDate && (
            <p className="mt-1 text-sm text-red-500">{errors.purchaseDate}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          预计使用寿命: {formData.expectedLifespan} 个月 ({(formData.expectedLifespan / 12).toFixed(1)} 年)
        </label>
        <input
          type="range"
          min="6"
          max="120"
          step="6"
          value={formData.expectedLifespan}
          onChange={(e) => setFormData({ ...formData, expectedLifespan: Number(e.target.value) })}
          className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary-500"
        />
        <div className="flex justify-between mt-1 text-xs text-gray-500">
          <span>6个月</span>
          <span>10年</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          状态
        </label>
        <div className="flex gap-3">
          <label
            className={cn(
              'flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all',
              formData.status === 'active'
                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
            )}
          >
            <input
              type="radio"
              name="status"
              value="active"
              checked={formData.status === 'active'}
              onChange={() => setFormData({ ...formData, status: 'active' })}
              className="sr-only"
            />
            <span className="text-lg">✅</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">在役</span>
          </label>
          <label
            className={cn(
              'flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all',
              formData.status === 'retired'
                ? 'border-gray-500 bg-gray-50 dark:bg-gray-700'
                : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
            )}
          >
            <input
              type="radio"
              name="status"
              value="retired"
              checked={formData.status === 'retired'}
              onChange={() => setFormData({ ...formData, status: 'retired' })}
              className="sr-only"
            />
            <span className="text-lg">📦</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">已退役</span>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          备注
        </label>
        <textarea
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="添加一些备注信息..."
          rows={3}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
        />
      </div>

      <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl p-4">
        <h4 className="text-sm font-medium text-amber-800 dark:text-amber-300 mb-3">
          📊 实时估算
        </h4>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-xs text-amber-600 dark:text-amber-400 mb-1">已使用</p>
            <p className="text-lg font-bold text-amber-700 dark:text-amber-300">
              {daysUsed} 天
            </p>
          </div>
          <div>
            <p className="text-xs text-amber-600 dark:text-amber-400 mb-1">当前价值</p>
            <p className="text-lg font-bold text-amber-700 dark:text-amber-300">
              {formatCurrency(currentValue)}
            </p>
          </div>
          <div>
            <p className="text-xs text-amber-600 dark:text-amber-400 mb-1">日均成本</p>
            <p className="text-lg font-bold text-amber-700 dark:text-amber-300">
              ¥{daysUsed > 0 ? ((formData.purchasePrice - currentValue) / daysUsed).toFixed(2) : '0.00'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
        >
          取消
        </button>
        <button
          type="submit"
          className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-medium shadow-md hover:shadow-lg transition-all"
        >
          {isEditing ? '保存修改' : '添加产品'}
        </button>
      </div>
    </form>
  );
}
