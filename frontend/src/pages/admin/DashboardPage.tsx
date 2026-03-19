import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { fetchDashboard } from '@/lib/adminApi';
import {
  Users,
  UserPlus,
  CalendarDays,
  TrendingUp,
  Loader2,
  FolderOpen,
  Database,
  ArrowRight,
  BarChart3,
} from 'lucide-react';

const STATUS_COLORS: Record<string, string> = {
  NEW: 'bg-blue-100 text-blue-800',
  CONFIRMED: 'bg-green-100 text-green-800',
  SOLD: 'bg-purple-100 text-purple-800',
  EXCLUDED: 'bg-red-100 text-red-800',
};

const STATUS_LABELS: Record<string, string> = {
  NEW: '신규',
  CONFIRMED: '확인완료',
  SOLD: '판매완료',
  EXCLUDED: '제외',
};

export default function DashboardPage() {
  const { token, name: adminName } = useAdminAuth();
  const navigate = useNavigate();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    fetchDashboard(token)
      .then(setData)
      .catch((err) => setError(err.message || '대시보드 데이터를 불러오지 못했습니다.'))
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="animate-spin text-artive-green" size={32} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  if (!data) return null;

  // API 응답: categoryStats는 { "배우 지망생": 0, ... } 형태의 객체
  const categoryEntries: [string, number][] = data.categoryStats
    ? Object.entries(data.categoryStats)
    : [];
  const maxCatCount = Math.max(...categoryEntries.map(([, c]) => c as number), 1);
  const totalCategories = categoryEntries.length;

  // statusStats: { NEW: 0, CONFIRMED: 0, ... }
  const statusStats = data.statusStats || {};

  const statCards = [
    { label: '총 수집', value: data.totalCount ?? 0, icon: Users, color: 'text-blue-600 bg-blue-50' },
    { label: '오늘', value: data.todayCount ?? 0, icon: UserPlus, color: 'text-green-600 bg-green-50' },
    { label: '이번 주', value: data.weekCount ?? 0, icon: CalendarDays, color: 'text-purple-600 bg-purple-50' },
    { label: '이번 달', value: data.monthCount ?? 0, icon: TrendingUp, color: 'text-orange-600 bg-orange-50' },
  ];

  const hasData = (data.totalCount ?? 0) > 0;

  return (
    <div className="space-y-6">
      {/* 인사 + 요약 */}
      <div className="bg-gradient-to-r from-artive-dark to-artive-darker rounded-xl p-6 text-white">
        <h1 className="text-xl font-bold">
          안녕하세요, {adminName || '관리자'}님
        </h1>
        <p className="text-sm text-gray-300 mt-1">
          현재 <span className="text-artive-green font-semibold">{totalCategories}개</span> 카테고리에서
          총 <span className="text-artive-green font-semibold">{(data.totalCount ?? 0).toLocaleString()}건</span>의 DB가 수집되었습니다.
        </p>
      </div>

      {/* 통계 카드 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4"
          >
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${card.color}`}>
              <card.icon size={22} />
            </div>
            <div>
              <p className="text-xs text-gray-500">{card.label}</p>
              <p className="text-2xl font-bold text-gray-900">
                {card.value.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* 바로가기 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={() => navigate('/admin/categories')}
          className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition-shadow text-left group"
        >
          <div className="w-10 h-10 rounded-lg bg-artive-green/10 flex items-center justify-center">
            <FolderOpen size={20} className="text-artive-green" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-900">카테고리 관리</p>
            <p className="text-xs text-gray-400">{totalCategories}개 카테고리</p>
          </div>
          <ArrowRight size={16} className="text-gray-300 group-hover:text-artive-green transition-colors" />
        </button>
        <button
          onClick={() => navigate('/admin/applicants')}
          className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition-shadow text-left group"
        >
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
            <Database size={20} className="text-blue-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-900">수집 DB 관리</p>
            <p className="text-xs text-gray-400">{(data.totalCount ?? 0).toLocaleString()}건</p>
          </div>
          <ArrowRight size={16} className="text-gray-300 group-hover:text-artive-green transition-colors" />
        </button>
        <button
          onClick={() => navigate('/admin/categories/new')}
          className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition-shadow text-left group"
        >
          <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
            <BarChart3 size={20} className="text-purple-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-900">카테고리 추가</p>
            <p className="text-xs text-gray-400">새 분야 등록</p>
          </div>
          <ArrowRight size={16} className="text-gray-300 group-hover:text-artive-green transition-colors" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 카테고리별 현황 */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-4">
            카테고리별 수집 현황
          </h2>
          {categoryEntries.length > 0 ? (
            <div className="space-y-3">
              {categoryEntries.map(([name, count]) => {
                const pct = Math.round(((count as number) / maxCatCount) * 100);
                return (
                  <div key={name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700">{name}</span>
                      <span className="font-medium text-gray-900">
                        {(count as number).toLocaleString()}건
                      </span>
                    </div>
                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-artive-green rounded-full transition-all duration-500"
                        style={{ width: `${pct}%`, minWidth: count ? '8px' : '0' }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-gray-400 text-center py-8">
              등록된 카테고리가 없습니다.
            </p>
          )}
        </div>

        {/* 상태별 현황 */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-4">
            상태별 현황
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {(['NEW', 'CONFIRMED', 'SOLD', 'EXCLUDED'] as const).map(
              (status) => (
                <div
                  key={status}
                  className="rounded-lg p-4 text-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
                  onClick={() => navigate(`/admin/applicants?status=${status}`)}
                >
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[status]}`}
                  >
                    {STATUS_LABELS[status]}
                  </span>
                  <p className="text-2xl font-bold text-gray-900 mt-2">
                    {(statusStats[status] ?? 0).toLocaleString()}
                  </p>
                </div>
              )
            )}
          </div>
          {!hasData && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg text-center">
              <p className="text-sm text-gray-400">
                아직 수집된 데이터가 없습니다.
              </p>
              <p className="text-xs text-gray-400 mt-1">
                <a href="/apply" target="_blank" className="text-artive-green hover:underline">
                  지원 페이지
                </a>
                에서 테스트 데이터를 등록해보세요.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 최근 수집 데이터 */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-gray-900">
            최근 수집 데이터
          </h2>
          {hasData && (
            <button
              onClick={() => navigate('/admin/applicants')}
              className="text-sm text-artive-green hover:underline"
            >
              전체 보기
            </button>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-left">
                <th className="pb-3 font-medium text-gray-500">이름</th>
                <th className="pb-3 font-medium text-gray-500">카테고리</th>
                <th className="pb-3 font-medium text-gray-500">연락처</th>
                <th className="pb-3 font-medium text-gray-500">등록일</th>
                <th className="pb-3 font-medium text-gray-500">상태</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(data.recentApplicants || []).map((a: any) => (
                <tr
                  key={a.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => navigate(`/admin/applicants/${a.id}`)}
                >
                  <td className="py-3 text-gray-900 font-medium">{a.name}</td>
                  <td className="py-3 text-gray-600">{a.categoryName}</td>
                  <td className="py-3 text-gray-600">{a.phone}</td>
                  <td className="py-3 text-gray-600">
                    {new Date(a.createdAt).toLocaleDateString('ko-KR')}
                  </td>
                  <td className="py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[a.status] ?? 'bg-gray-100 text-gray-600'}`}
                    >
                      {STATUS_LABELS[a.status] ?? a.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {(data.recentApplicants || []).length === 0 && (
            <div className="text-center py-12">
              <Users size={40} className="mx-auto text-gray-200 mb-3" />
              <p className="text-sm text-gray-400">아직 수집된 데이터가 없습니다.</p>
              <p className="text-xs text-gray-300 mt-1">
                지원자가 폼을 작성하면 여기에 표시됩니다.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
