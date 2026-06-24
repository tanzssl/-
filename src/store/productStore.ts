import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, FilterStatus, SortField, SortOrder } from '@/types';
import { generateId } from '@/utils/calculator';

interface ProductStore {
  products: Product[];
  filterStatus: FilterStatus;
  sortField: SortField;
  sortOrder: SortOrder;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  toggleStatus: (id: string) => void;
  setFilterStatus: (status: FilterStatus) => void;
  setSortField: (field: SortField) => void;
  setSortOrder: (order: SortOrder) => void;
  exportData: () => string;
  importData: (data: string, mode: 'merge' | 'replace') => { success: boolean; count: number };
  clearAllData: () => void;
}

const sampleProducts: Product[] = [
  {
    id: 'sample1',
    name: 'iPhone 15 Pro',
    category: '手机',
    purchasePrice: 7999,
    purchaseDate: '2023-10-15',
    expectedLifespan: 36,
    status: 'active',
    notes: '主力机，使用频率很高',
    emoji: '📱',
    createdAt: '2023-10-15T00:00:00.000Z',
    updatedAt: '2023-10-15T00:00:00.000Z',
  },
  {
    id: 'sample2',
    name: 'MacBook Pro 14"',
    category: '电脑',
    purchasePrice: 14999,
    purchaseDate: '2023-03-20',
    expectedLifespan: 60,
    status: 'active',
    notes: '工作用，每天都在用',
    emoji: '💻',
    createdAt: '2023-03-20T00:00:00.000Z',
    updatedAt: '2023-03-20T00:00:00.000Z',
  },
  {
    id: 'sample3',
    name: 'AirPods Pro 2',
    category: '耳机',
    purchasePrice: 1899,
    purchaseDate: '2022-12-01',
    expectedLifespan: 24,
    status: 'retired',
    notes: '电池不行了，换了新款',
    emoji: '🎧',
    createdAt: '2022-12-01T00:00:00.000Z',
    updatedAt: '2024-06-01T00:00:00.000Z',
  },
  {
    id: 'sample4',
    name: 'iPad Air',
    category: '平板',
    purchasePrice: 4799,
    purchaseDate: '2024-01-10',
    expectedLifespan: 48,
    status: 'active',
    notes: '看剧和笔记用',
    emoji: '📟',
    createdAt: '2024-01-10T00:00:00.000Z',
    updatedAt: '2024-01-10T00:00:00.000Z',
  },
  {
    id: 'sample5',
    name: 'Apple Watch Series 9',
    category: '手表',
    purchasePrice: 2999,
    purchaseDate: '2023-11-05',
    expectedLifespan: 36,
    status: 'active',
    notes: '每天戴，运动用',
    emoji: '⌚',
    createdAt: '2023-11-05T00:00:00.000Z',
    updatedAt: '2023-11-05T00:00:00.000Z',
  },
];

export const useProductStore = create<ProductStore>()(
  persist<ProductStore>(
    (set) => ({
      products: sampleProducts,
      filterStatus: 'all',
      sortField: 'purchaseDate',
      sortOrder: 'desc',

      addProduct: (product) =>
        set((state) => ({
          products: [
            {
              ...product,
              id: generateId(),
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
            ...state.products,
          ],
        })),

      updateProduct: (id, product) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id
              ? { ...p, ...product, updatedAt: new Date().toISOString() }
              : p
          ),
        })),

      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),

      toggleStatus: (id) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id
              ? {
                  ...p,
                  status: p.status === 'active' ? 'retired' : 'active',
                  updatedAt: new Date().toISOString(),
                }
              : p
          ),
        })),

      setFilterStatus: (status) => set({ filterStatus: status }),
      setSortField: (field) => set({ sortField: field }),
      setSortOrder: (order) => set({ sortOrder: order }),

      exportData: () => {
        const state = useProductStore.getState();
        const exportObj = {
          version: '1.0',
          exportDate: new Date().toISOString(),
          products: state.products,
        };
        return JSON.stringify(exportObj, null, 2);
      },

      importData: (data, mode) => {
        try {
          const parsed = JSON.parse(data);
          const importedProducts = parsed.products || parsed;
          
          if (!Array.isArray(importedProducts)) {
            return { success: false, count: 0 };
          }

          const validProducts = importedProducts.filter((p: Product) => 
            p && p.name && p.purchasePrice && p.purchaseDate
          );

          if (mode === 'replace') {
            set({ products: validProducts });
          } else {
            set((state) => {
              const existingIds = new Set(state.products.map((p) => p.id));
              const newProducts = validProducts.filter((p: Product) => !existingIds.has(p.id));
              return { products: [...state.products, ...newProducts] };
            });
          }

          return { success: true, count: validProducts.length };
        } catch {
          return { success: false, count: 0 };
        }
      },

      clearAllData: () => {
        set({ products: [] });
      },
    }),
    {
      name: 'product-tracker-storage',
    }
  )
);
