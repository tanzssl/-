import { Filter, ArrowUpDown, Plus } from 'lucide-react';
import type { FilterStatus, SortField, SortOrder } from '@/types';
import { cn } from '@/lib/utils';

interface FilterBarProps {
  filterStatus: FilterStatus;
  sortField: SortField;
  sortOrder: SortOrder;
  onFilterChange: (status: FilterStatus) => void;
  onSortChange: (field: SortField) => void;
  onSortOrderChange: (order: SortOrder) => void;
  onAddClick: () => void;
  productCount: number;
}

const statusFilters: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'active', label: '在役' },
  { value: 'retired', label: '已退役' },
];

const sortOptions: { value: SortField; label: string }[] = [
  { value: 'purchaseDate', label: '购买日期' },
  { value: 'purchasePrice', label: '价格' },
  { value: 'daysUsed', label: '使用天数' },
  { value: 'currentValue', label: '当前价值' },
];

export default function FilterBar({
  filterStatus,
  sortField,
  sortOrder,
  onFilterChange,
  onSortChange,
  onSortOrderChange,
  onAddClick,
  productCount,
}: FilterBarProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {productCount} 件产品
            </span>
          </div>

          <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-xl p-1">
            {statusFilters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => onFilterChange(filter.value)}
                className={cn(
                  'px-3 py-1.5 text-sm font-medium rounded-lg transition-all',
                  filterStatus === filter.value
                    ? 'bg-white dark:bg-gray-600 text-primary-600 dark:text-primary-400 shadow-sm'
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-gray-500" />
            <select
              value={sortField}
              onChange={(e) => onSortChange(e.target.value as SortField)}
              className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-sm rounded-lg px-3 py-2 border-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <button
              onClick={() => onSortOrderChange(sortOrder === 'desc' ? 'asc' : 'desc')}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              <ArrowUpDown
                className={cn(
                  'w-4 h-4 transition-transform',
                  sortOrder === 'asc' ? 'rotate-180' : ''
                )}
              />
            </button>
          </div>

          <button
            onClick={onAddClick}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-medium rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">添加产品</span>
          </button>
        </div>
      </div>
    </div>
  );
}
