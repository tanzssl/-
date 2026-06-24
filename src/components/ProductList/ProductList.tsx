import { useMemo, useState } from 'react';
import { Package } from 'lucide-react';
import ProductCard from './ProductCard';
import FilterBar from './FilterBar';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { useProductStore } from '@/store/productStore';
import type { Product, FilterStatus, SortField, SortOrder } from '@/types';
import { calculateDaysUsed, calculateCurrentValue } from '@/utils/calculator';

interface ProductListProps {
  onEditProduct: (product: Product) => void;
  onAddProduct: () => void;
}

export default function ProductList({ onEditProduct, onAddProduct }: ProductListProps) {
  const {
    products,
    filterStatus,
    sortField,
    sortOrder,
    deleteProduct,
    toggleStatus,
    setFilterStatus,
    setSortField,
    setSortOrder,
  } = useProductStore();

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [deleteProductName, setDeleteProductName] = useState<string>('');

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    if (filterStatus !== 'all') {
      result = result.filter((p) => p.status === filterStatus);
    }

    result.sort((a, b) => {
      let comparison = 0;

      switch (sortField) {
        case 'purchaseDate':
          comparison = new Date(a.purchaseDate).getTime() - new Date(b.purchaseDate).getTime();
          break;
        case 'purchasePrice':
          comparison = a.purchasePrice - b.purchasePrice;
          break;
        case 'daysUsed':
          comparison = calculateDaysUsed(a.purchaseDate) - calculateDaysUsed(b.purchaseDate);
          break;
        case 'currentValue':
          comparison = calculateCurrentValue(a) - calculateCurrentValue(b);
          break;
      }

      return sortOrder === 'desc' ? -comparison : comparison;
    });

    return result;
  }, [products, filterStatus, sortField, sortOrder]);

  const handleDeleteClick = (id: string, name: string) => {
    setDeleteConfirmId(id);
    setDeleteProductName(name);
  };

  const handleConfirmDelete = () => {
    if (deleteConfirmId) {
      deleteProduct(deleteConfirmId);
      setDeleteConfirmId(null);
      setDeleteProductName('');
    }
  };

  const handleCancelDelete = () => {
    setDeleteConfirmId(null);
    setDeleteProductName('');
  };

  return (
    <div>
      <FilterBar
        filterStatus={filterStatus as FilterStatus}
        sortField={sortField as SortField}
        sortOrder={sortOrder as SortOrder}
        onFilterChange={setFilterStatus}
        onSortChange={setSortField}
        onSortOrderChange={setSortOrder}
        onAddClick={onAddProduct}
        productCount={filteredAndSortedProducts.length}
      />

      {filteredAndSortedProducts.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-12 text-center">
          <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
            <Package className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            还没有产品
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            点击上方按钮添加你的第一件电子产品
          </p>
          <button
            onClick={onAddProduct}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-medium rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            添加第一件产品
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredAndSortedProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={onEditProduct}
              onDelete={(id) => handleDeleteClick(id, product.name)}
              onToggleStatus={toggleStatus}
              index={index}
            />
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteConfirmId}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title="确认删除"
        message={`确定要删除「${deleteProductName}」吗？此操作不可撤销。`}
        confirmText="删除"
        cancelText="取消"
        variant="danger"
      />
    </div>
  );
}
