import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import {
  fetchAdminCategories,
  deleteCategory as apiDeleteCategory,
} from '@/lib/adminApi';
import { Plus, Pencil, Trash2, Loader2, X } from 'lucide-react';

interface Category {
  id: number;
  name: string;
  description: string;
  displayOrder: number;
  isActive: boolean;
  fields?: any[];
  fieldCount?: number;
}

export default function CategoriesPage() {
  const { token } = useAdminAuth();
  const navigate = useNavigate();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);
  const [deleting, setDeleting] = useState(false);

  function loadCategories() {
    if (!token) return;
    setLoading(true);
    fetchAdminCategories(token)
      .then((data) => {
        setCategories(data);
        setError('');
      })
      .catch((err) => setError(err.message || '카테고리를 불러오지 못했습니다.'))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  async function handleDelete() {
    if (!deleteTarget || !token) return;
    setDeleting(true);
    try {
      await apiDeleteCategory(token, deleteTarget.id);
      setDeleteTarget(null);
      loadCategories();
    } catch (err: any) {
      setError(err.message || '삭제에 실패했습니다.');
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="animate-spin text-artive-green" size={32} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">카테고리 관리</h1>
        <button
          onClick={() => navigate('/admin/categories/new')}
          className="inline-flex items-center gap-2 px-4 py-2 bg-artive-green text-white rounded-lg hover:bg-artive-green/90 transition-colors text-sm font-medium"
        >
          <Plus size={16} />
          새 카테고리
        </button>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-left">
                <th className="px-6 py-3 font-medium text-gray-500">순서</th>
                <th className="px-6 py-3 font-medium text-gray-500">이름</th>
                <th className="px-6 py-3 font-medium text-gray-500">설명</th>
                <th className="px-6 py-3 font-medium text-gray-500">필드 수</th>
                <th className="px-6 py-3 font-medium text-gray-500">상태</th>
                <th className="px-6 py-3 font-medium text-gray-500">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {categories.map((cat) => (
                <tr
                  key={cat.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => navigate(`/admin/categories/${cat.id}`)}
                >
                  <td className="px-6 py-4 text-gray-600">
                    {cat.displayOrder}
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {cat.name}
                  </td>
                  <td className="px-6 py-4 text-gray-600 max-w-xs truncate">
                    {cat.description}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {cat.fieldCount ?? cat.fields?.length ?? 0}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        cat.isActive
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {cat.isActive ? '활성' : '비활성'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/admin/categories/${cat.id}`);
                        }}
                        className="p-1.5 text-gray-400 hover:text-artive-green transition-colors"
                        title="수정"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteTarget(cat);
                        }}
                        className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                        title="삭제"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {categories.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-gray-400"
                  >
                    등록된 카테고리가 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                카테고리 삭제
              </h3>
              <button
                onClick={() => setDeleteTarget(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              <span className="font-medium text-gray-900">
                "{deleteTarget.name}"
              </span>{' '}
              카테고리를 삭제하시겠습니까?
              <br />
              이 작업은 되돌릴 수 없습니다.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                취소
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-4 py-2 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600 disabled:opacity-50"
              >
                {deleting ? '삭제 중...' : '삭제'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
