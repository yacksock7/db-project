import { useEffect, useState, type FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import {
  fetchAdminCategory,
  createCategory,
  updateCategory,
  addCategoryField,
  updateCategoryField,
  deleteCategoryField,
} from '@/lib/adminApi';
import { ArrowLeft, Plus, X, Loader2, Save } from 'lucide-react';

interface FieldData {
  id?: number;
  fieldLabel: string;
  fieldName: string;
  fieldType: string;
  isRequired: boolean;
  displayOrder: number;
  options: string;
  _isNew?: boolean;
  _deleted?: boolean;
}

const FIELD_TYPES = [
  { value: 'text', label: '텍스트' },
  { value: 'number', label: '숫자' },
  { value: 'select', label: '선택(드롭다운)' },
  { value: 'textarea', label: '긴 텍스트' },
  { value: 'date', label: '날짜' },
  { value: 'file', label: '파일' },
];

export default function CategoryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id && id !== 'new';
  const navigate = useNavigate();
  const { token } = useAdminAuth();

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Category fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [displayOrder, setDisplayOrder] = useState(0);
  const [isActive, setIsActive] = useState(true);

  // Dynamic fields
  const [fields, setFields] = useState<FieldData[]>([]);

  useEffect(() => {
    if (!isEdit || !token || !id) return;
    setLoading(true);
    fetchAdminCategory(token, Number(id))
      .then((cat) => {
        setName(cat.name || '');
        setDescription(cat.description || '');
        setDisplayOrder(cat.displayOrder ?? 0);
        setIsActive(cat.isActive ?? true);
        setFields(
          (cat.fields || []).map((f: any) => ({
            id: f.id,
            fieldLabel: f.fieldLabel || '',
            fieldName: f.fieldName || '',
            fieldType: f.fieldType || 'text',
            isRequired: f.isRequired ?? false,
            displayOrder: f.displayOrder ?? 0,
            options: f.options || '',
          }))
        );
      })
      .catch((err) => setError(err.message || '카테고리를 불러오지 못했습니다.'))
      .finally(() => setLoading(false));
  }, [isEdit, id, token]);

  function addField() {
    setFields((prev) => [
      ...prev,
      {
        fieldLabel: '',
        fieldName: '',
        fieldType: 'text',
        isRequired: false,
        displayOrder: prev.length + 1,
        options: '',
        _isNew: true,
      },
    ]);
  }

  function updateField(index: number, partial: Partial<FieldData>) {
    setFields((prev) =>
      prev.map((f, i) => (i === index ? { ...f, ...partial } : f))
    );
  }

  function removeField(index: number) {
    setFields((prev) => {
      const field = prev[index];
      if (field.id) {
        // Mark existing field as deleted
        return prev.map((f, i) =>
          i === index ? { ...f, _deleted: true } : f
        );
      }
      // Remove new field entirely
      return prev.filter((_, i) => i !== index);
    });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!token) return;
    setSaving(true);
    setError('');

    try {
      const categoryData = { name, description, displayOrder, isActive };

      let categoryId: number;
      if (isEdit) {
        await updateCategory(token, Number(id), categoryData);
        categoryId = Number(id);
      } else {
        const created = await createCategory(token, categoryData);
        categoryId = created.id;
      }

      // Handle fields
      const activeFields = fields.filter((f) => !f._deleted);
      const deletedFields = fields.filter((f) => f._deleted && f.id);

      // Delete removed fields
      for (const f of deletedFields) {
        await deleteCategoryField(token, f.id!);
      }

      // Create or update fields
      for (const f of activeFields) {
        const fieldData = {
          fieldLabel: f.fieldLabel,
          fieldName: f.fieldName,
          fieldType: f.fieldType,
          isRequired: f.isRequired,
          displayOrder: f.displayOrder,
          options: f.options,
        };

        if (f.id) {
          await updateCategoryField(token, f.id, fieldData);
        } else {
          await addCategoryField(token, categoryId, fieldData);
        }
      }

      navigate('/admin/categories');
    } catch (err: any) {
      setError(err.message || '저장에 실패했습니다.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="animate-spin text-artive-green" size={32} />
      </div>
    );
  }

  const visibleFields = fields.filter((f) => !f._deleted);

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/admin/categories')}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          {isEdit ? '카테고리 수정' : '새 카테고리'}
        </h1>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Category info */}
        <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">기본 정보</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                이름 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-artive-green focus:ring-2 focus:ring-artive-green/20 outline-none text-sm"
                placeholder="카테고리 이름"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                정렬 순서
              </label>
              <input
                type="number"
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-artive-green focus:ring-2 focus:ring-artive-green/20 outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              설명
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-artive-green focus:ring-2 focus:ring-artive-green/20 outline-none text-sm resize-none"
              placeholder="카테고리 설명"
            />
          </div>

          <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-gray-700">
              활성 여부
            </label>
            <button
              type="button"
              onClick={() => setIsActive((v) => !v)}
              className={`relative w-11 h-6 rounded-full transition-colors ${
                isActive ? 'bg-artive-green' : 'bg-gray-300'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  isActive ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
            <span className="text-sm text-gray-500">
              {isActive ? '활성' : '비활성'}
            </span>
          </div>
        </div>

        {/* Fields */}
        <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">필드 목록</h2>
            <button
              type="button"
              onClick={addField}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-artive-green text-white rounded-lg hover:bg-artive-green/90 transition-colors text-sm"
            >
              <Plus size={14} />
              필드 추가
            </button>
          </div>

          {visibleFields.length === 0 && (
            <p className="text-sm text-gray-400 text-center py-8">
              등록된 필드가 없습니다. "필드 추가" 버튼을 눌러 추가하세요.
            </p>
          )}

          <div className="space-y-4">
            {fields.map((field, index) => {
              if (field._deleted) return null;
              return (
                <div
                  key={field.id ?? `new-${index}`}
                  className="border border-gray-200 rounded-lg p-4 relative"
                >
                  <button
                    type="button"
                    onClick={() => removeField(index)}
                    className="absolute top-3 right-3 p-1 text-gray-400 hover:text-red-500 transition-colors"
                    title="필드 삭제"
                  >
                    <X size={16} />
                  </button>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pr-8">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">
                        필드 라벨
                      </label>
                      <input
                        type="text"
                        value={field.fieldLabel}
                        onChange={(e) =>
                          updateField(index, { fieldLabel: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-artive-green focus:ring-2 focus:ring-artive-green/20 outline-none text-sm"
                        placeholder="표시 이름"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">
                        필드명 (영문)
                      </label>
                      <input
                        type="text"
                        value={field.fieldName}
                        onChange={(e) =>
                          updateField(index, { fieldName: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-artive-green focus:ring-2 focus:ring-artive-green/20 outline-none text-sm"
                        placeholder="field_name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">
                        필드 타입
                      </label>
                      <select
                        value={field.fieldType}
                        onChange={(e) =>
                          updateField(index, { fieldType: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-artive-green focus:ring-2 focus:ring-artive-green/20 outline-none text-sm bg-white"
                      >
                        {FIELD_TYPES.map((ft) => (
                          <option key={ft.value} value={ft.value}>
                            {ft.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">
                        정렬 순서
                      </label>
                      <input
                        type="number"
                        value={field.displayOrder}
                        onChange={(e) =>
                          updateField(index, {
                            displayOrder: Number(e.target.value),
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-artive-green focus:ring-2 focus:ring-artive-green/20 outline-none text-sm"
                      />
                    </div>
                    <div className="flex items-end pb-1">
                      <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={field.isRequired}
                          onChange={(e) =>
                            updateField(index, {
                              isRequired: e.target.checked,
                            })
                          }
                          className="w-4 h-4 rounded border-gray-300 text-artive-green focus:ring-artive-green"
                        />
                        필수 항목
                      </label>
                    </div>
                    {field.fieldType === 'select' && (
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">
                          옵션 (쉼표 구분)
                        </label>
                        <input
                          type="text"
                          value={field.options}
                          onChange={(e) =>
                            updateField(index, { options: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-artive-green focus:ring-2 focus:ring-artive-green/20 outline-none text-sm"
                          placeholder="옵션1, 옵션2, 옵션3"
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 justify-end">
          <button
            type="button"
            onClick={() => navigate('/admin/categories')}
            className="px-6 py-2.5 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
          >
            취소
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-artive-green text-white rounded-lg hover:bg-artive-green/90 disabled:opacity-50 transition-colors text-sm font-medium"
          >
            {saving ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Save size={16} />
            )}
            {saving ? '저장 중...' : '저장'}
          </button>
        </div>
      </form>
    </div>
  );
}
