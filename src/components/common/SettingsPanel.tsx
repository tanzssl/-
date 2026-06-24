import { useRef, useState } from 'react';
import { Download, Upload, Trash2, FileJson, Check, X, Settings as SettingsIcon } from 'lucide-react';
import Modal from './Modal';
import ConfirmDialog from './ConfirmDialog';
import { useProductStore } from '@/store/productStore';
import { cn } from '@/lib/utils';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const { products, exportData, importData, clearAllData } = useProductStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [importResult, setImportResult] = useState<{ success: boolean; message: string } | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const date = new Date().toISOString().split('T')[0];
    link.download = `产品数据_${date}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const result = importData(content, importMode);
        if (result.success) {
          setImportResult({
            success: true,
            message: `成功导入 ${result.count} 条数据`,
          });
        } else {
          setImportResult({
            success: false,
            message: '导入失败，文件格式不正确',
          });
        }
      } catch {
        setImportResult({
          success: false,
          message: '导入失败，无法读取文件',
        });
      }
    };
    reader.readAsText(file);
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClearAll = () => {
    clearAllData();
    setShowClearConfirm(false);
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title="设置">
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <SettingsIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">数据管理</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">共 {products.length} 条产品数据</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                  <Download className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">导出数据</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">导出为 JSON 文件备份</p>
                </div>
              </div>
              <button
                onClick={handleExport}
                disabled={products.length === 0}
                className={cn(
                  'px-4 py-2 rounded-lg font-medium transition-all',
                  products.length === 0
                    ? 'bg-gray-200 dark:bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-md hover:shadow-lg'
                )}
              >
                导出
              </button>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Upload className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">导入数据</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">从 JSON 文件导入数据</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setImportMode('merge')}
                  className={cn(
                    'flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all',
                    importMode === 'merge'
                      ? 'bg-blue-500 text-white'
                      : 'bg-white dark:bg-gray-600 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-500'
                  )}
                >
                  合并导入
                </button>
                <button
                  onClick={() => setImportMode('replace')}
                  className={cn(
                    'flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all',
                    importMode === 'replace'
                      ? 'bg-amber-500 text-white'
                      : 'bg-white dark:bg-gray-600 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-500'
                  )}
                >
                  替换导入
                </button>
              </div>

              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all"
                >
                  <FileJson className="w-4 h-4" />
                  选择文件导入
                </button>
              </div>

              {importResult && (
                <div
                  className={cn(
                    'flex items-center gap-2 p-3 rounded-lg text-sm',
                    importResult.success
                      ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                      : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                  )}
                >
                  {importResult.success ? (
                    <Check className="w-4 h-4 flex-shrink-0" />
                  ) : (
                    <X className="w-4 h-4 flex-shrink-0" />
                  )}
                  {importResult.message}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                  <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">清空数据</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">删除所有产品数据</p>
                </div>
              </div>
              <button
                onClick={() => setShowClearConfirm(true)}
                disabled={products.length === 0}
                className={cn(
                  'px-4 py-2 rounded-lg font-medium transition-all',
                  products.length === 0
                    ? 'bg-gray-200 dark:bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-red-500 hover:bg-red-600 text-white shadow-md hover:shadow-lg'
                )}
              >
                清空
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-center text-gray-400 dark:text-gray-500">
              数据保存在浏览器本地存储中，请定期备份
            </p>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={showClearConfirm}
        onClose={() => setShowClearConfirm(false)}
        onConfirm={handleClearAll}
        title="确认清空"
        message="确定要清空所有产品数据吗？此操作不可撤销，建议先导出备份。"
        confirmText="确认清空"
        cancelText="取消"
        variant="danger"
      />
    </>
  );
}
