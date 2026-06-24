import { useState } from 'react';
import { Sparkles, Moon, Sun, Settings as SettingsIcon } from 'lucide-react';
import { Dashboard } from '@/components/Dashboard/Dashboard';
import ProductList from '@/components/ProductList/ProductList';
import ProductForm from '@/components/ProductForm/ProductForm';
import Modal from '@/components/common/Modal';
import SettingsPanel from '@/components/common/SettingsPanel';
import { useProductStore } from '@/store/productStore';
import { useTheme } from '@/hooks/useTheme';
import type { Product } from '@/types';
import { calculateStatistics, formatCurrency } from '@/utils/calculator';

export default function Home() {
  const { products, addProduct, updateProduct } = useProductStore();
  const { isDark, toggleTheme } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const stats = calculateStatistics(products);

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleSubmit = (data: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, data);
    } else {
      addProduct(data);
    }
    handleCloseModal();
  };

  const displayStats = {
    totalInvestment: formatCurrency(stats.totalInvestment),
    currentValue: formatCurrency(stats.currentValue),
    activeCount: stats.activeCount,
    retiredCount: stats.retiredCount,
    totalDaysUsed: stats.totalDaysUsed,
    depreciationRate: stats.depreciationRate,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 transition-colors duration-300">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200/30 dark:bg-primary-900/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-amber-200/20 dark:bg-amber-900/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-emerald-200/20 dark:bg-emerald-900/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <header className="sticky top-0 z-40 backdrop-blur-md bg-white/70 dark:bg-gray-900/70 border-b border-gray-200/50 dark:border-gray-700/50">
          <div className="container py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/25">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    产品价值追踪
                  </h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    记录你的每一件数码产品
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsSettingsOpen(true)}
                  className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  title="设置"
                >
                  <SettingsIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </button>
                <button
                  onClick={toggleTheme}
                  className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  title="切换主题"
                >
                  {isDark ? (
                    <Sun className="w-5 h-5 text-amber-500" />
                  ) : (
                    <Moon className="w-5 h-5 text-gray-600" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="container py-6 space-y-6">
          <Dashboard stats={displayStats} />

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                我的产品
              </h2>
            </div>
            <ProductList
              onEditProduct={handleEditProduct}
              onAddProduct={handleAddProduct}
            />
          </div>
        </main>

        <footer className="container py-8 text-center">
          <p className="text-sm text-gray-400 dark:text-gray-500">
            数据保存在本地浏览器中 · 共 {products.length} 件产品
          </p>
        </footer>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingProduct ? '编辑产品' : '添加产品'}
      >
        <ProductForm
          product={editingProduct}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
        />
      </Modal>

      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}
