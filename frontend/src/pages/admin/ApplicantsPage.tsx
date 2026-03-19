import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import {
  fetchAdminApplicants,
  fetchAdminCategories,
  bulkUpdateStatus,
} from '@/lib/adminApi';
import {
  Search,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const STATUS_COLORS: Record<string, string> = {
  NEW: 'bg-blue-100 text-blue-800',
  CONFIRMED: 'bg-green-100 text-green-800',
  SOLD: 'bg-purple-100 text-purple-800',
  EXCLUDED: 'bg-red-100 text-red-800',
};

const STATUS_LABELS: Record<string, string> = {
  NEW: '신규',
  CONFIRMED: '확인',
  SOLD: '매각',
  EXCLUDED: '제외',
};

const STATUSES = ['NEW', 'CONFIRMED', 'SOLD', 'EXCLUDED'];

interface Applicant {
  id: number;
  name: string;
  categoryName: string;
  phone: string;
  email: string;
  region: string;
  status: string;
  createdAt: string;
}

export default function ApplicantsPage() {
  const { token } = useAdminAuth();
  const navigate = useNavigate();

  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filters
  const [categoryId, setCategoryId] = useState<number | undefined>();
  const [status, setStatus] = useState<string>('');
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');

  // Pagination
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const pageSize = 20;

  // Categories for filter dropdown
  const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);

  // Bulk selection
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [bulkStatus, setBulkStatus] = useState('');
  const [bulkLoading, setBulkLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    fetchAdminCategories(token)
      .then(setCategories)
      .catch(() => {});
  }, [token]);

  const loadApplicants = useCallback(() => {
    if (!token) return;
    setLoading(true);
    fetchAdminApplicants(token, {
      categoryId,
      status: status || undefined,
      page,
      size: pageSize,
      search: search || undefined,
    })
      .then((data) => {
        setApplicants(data.content);
        setTotalPages(data.totalPages);
        setError('');
      })
      .catch((err) => setError(err.message || '데이터를 불러오지 못했습니다.'))
      .finally(() => setLoading(false));
  }, [token, categoryId, status, page, search]);

  useEffect(() => {
    loadApplicants();
  }, [loadApplicants]);

  function handleSearch() {
    setPage(0);
    setSearch(searchInput);
  }

  function toggleSelect(id: number) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleSelectAll() {
    if (selected.size === applicants.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(applicants.map((a) => a.id)));
    }
  }

  async function handleBulkUpdate() {
    if (!token || selected.size === 0 || !bulkStatus) return;
    setBulkLoading(true);
    try {
      await bulkUpdateStatus(token, Array.from(selected), bulkStatus);
      setSelected(new Set());
      setBulkStatus('');
      loadApplicants();
    } catch (err: any) {
      setError(err.message || '상태 변경에 실패했습니다.');
    } finally {
      setBulkLoading(false);
    }
  }

  // Generate page numbers
  function pageNumbers(): number[] {
    const pages: number[] = [];
    const start = Math.max(0, page - 2);
    const end = Math.min(totalPages - 1, page + 2);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">수집 DB 관리</h1>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
          {error}
        </div>
      )}

      {/* Filter bar */}
      <div className="bg-white rounded-xl shadow-sm p-4 flex flex-wrap gap-3 items-end">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            카테고리
          </label>
          <select
            value={categoryId ?? ''}
            onChange={(e) => {
              setCategoryId(e.target.value ? Number(e.target.value) : undefined);
              setPage(0);
            }}
            className="px-3 py-2 rounded-lg border border-gray-300 text-sm bg-white min-w-[140px]"
          >
            <option value="">전체</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            상태
          </label>
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(0);
            }}
            className="px-3 py-2 rounded-lg border border-gray-300 text-sm bg-white min-w-[120px]"
          >
            <option value="">전체</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-medium text-gray-500 mb-1">
            검색
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="이름, 연락처, 이메일 검색"
              className="flex-1 px-3 py-2 rounded-lg border border-gray-300 text-sm focus:border-artive-green focus:ring-2 focus:ring-artive-green/20 outline-none"
            />
            <button
              onClick={handleSearch}
              className="px-3 py-2 bg-artive-green text-white rounded-lg hover:bg-artive-green/90 transition-colors"
            >
              <Search size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Bulk actions */}
      {selected.size > 0 && (
        <div className="bg-blue-50 rounded-xl p-4 flex items-center gap-4 flex-wrap">
          <span className="text-sm font-medium text-blue-800">
            {selected.size}건 선택됨
          </span>
          <select
            value={bulkStatus}
            onChange={(e) => setBulkStatus(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-blue-200 text-sm bg-white"
          >
            <option value="">상태 선택</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
          <button
            onClick={handleBulkUpdate}
            disabled={!bulkStatus || bulkLoading}
            className="px-4 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {bulkLoading ? '변경 중...' : '일괄 상태 변경'}
          </button>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="animate-spin text-artive-green" size={32} />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-left">
                  <th className="px-4 py-3 w-10">
                    <input
                      type="checkbox"
                      checked={
                        applicants.length > 0 &&
                        selected.size === applicants.length
                      }
                      onChange={toggleSelectAll}
                      className="w-4 h-4 rounded border-gray-300 text-artive-green focus:ring-artive-green"
                    />
                  </th>
                  <th className="px-4 py-3 font-medium text-gray-500">이름</th>
                  <th className="px-4 py-3 font-medium text-gray-500">카테고리</th>
                  <th className="px-4 py-3 font-medium text-gray-500">연락처</th>
                  <th className="px-4 py-3 font-medium text-gray-500">이메일</th>
                  <th className="px-4 py-3 font-medium text-gray-500">지역</th>
                  <th className="px-4 py-3 font-medium text-gray-500">상태</th>
                  <th className="px-4 py-3 font-medium text-gray-500">등록일</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {applicants.map((a, idx) => (
                  <tr
                    key={a.id}
                    className={`cursor-pointer hover:bg-gray-50 ${
                      idx % 2 === 1 ? 'bg-gray-50/50' : ''
                    }`}
                    onClick={() => navigate(`/admin/applicants/${a.id}`)}
                  >
                    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selected.has(a.id)}
                        onChange={() => toggleSelect(a.id)}
                        className="w-4 h-4 rounded border-gray-300 text-artive-green focus:ring-artive-green"
                      />
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {a.name}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {a.categoryName}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{a.phone}</td>
                    <td className="px-4 py-3 text-gray-600">{a.email}</td>
                    <td className="px-4 py-3 text-gray-600">{a.region}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          STATUS_COLORS[a.status] ?? 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {STATUS_LABELS[a.status] ?? a.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {new Date(a.createdAt).toLocaleDateString('ko-KR')}
                    </td>
                  </tr>
                ))}
                {applicants.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-4 py-12 text-center text-gray-400"
                    >
                      데이터가 없습니다.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-1">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          {pageNumbers().map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                p === page
                  ? 'bg-artive-green text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {p + 1}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
