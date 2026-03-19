import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import {
  fetchAdminApplicant,
  updateApplicantStatus,
} from '@/lib/adminApi';
import { ArrowLeft, Loader2, Save, CheckCircle2, User } from 'lucide-react';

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

const CONSENT_LABELS: Record<string, string> = {
  COLLECTION: '개인정보 수집 및 이용 동의',
  THIRD_PARTY: '제3자 정보 제공 동의',
  MARKETING: '마케팅 수신 동의',
};

interface FieldValue {
  id: number;
  fieldLabel: string;
  fieldType: string;
  value: string;
}

interface ConsentItem {
  consentType: string;
  isAgreed: boolean;
  agreedAt: string | null;
}

interface ApplicantDetail {
  id: number;
  name: string;
  phone: string;
  email: string;
  birthDate: string;
  gender: string;
  region: string;
  status: string;
  categoryName: string;
  profileImageUrl: string | null;
  createdAt: string;
  fieldValues: FieldValue[];
  consents: ConsentItem[];
}

export default function ApplicantDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { token } = useAdminAuth();

  const [data, setData] = useState<ApplicantDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedStatus, setSelectedStatus] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (!token || !id) return;
    setLoading(true);
    fetchAdminApplicant(token, Number(id))
      .then((res) => {
        setData(res);
        setSelectedStatus(res.status);
      })
      .catch((err) => setError(err.message || '데이터를 불러오지 못했습니다.'))
      .finally(() => setLoading(false));
  }, [token, id]);

  async function handleStatusSave() {
    if (!token || !id || !selectedStatus) return;
    setSaving(true);
    setSaveSuccess(false);
    try {
      await updateApplicantStatus(token, Number(id), selectedStatus);
      setData((prev) => (prev ? { ...prev, status: selectedStatus } : prev));
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    } catch (err: any) {
      setError(err.message || '상태 변경에 실패했습니다.');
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

  if (error && !data) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500 mb-4">{error}</p>
        <button
          onClick={() => navigate('/admin/applicants')}
          className="text-sm text-artive-green hover:underline"
        >
          목록으로 돌아가기
        </button>
      </div>
    );
  }

  if (!data) return null;

  const infoItems = [
    { label: '이름', value: data.name },
    { label: '연락처', value: data.phone },
    { label: '이메일', value: data.email },
    { label: '생년월일', value: data.birthDate },
    { label: '성별', value: data.gender },
    { label: '지역', value: data.region },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/admin/applicants')}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        {/* Profile image */}
        <div className="w-16 h-16 rounded-full bg-gray-100 border-2 border-gray-200 flex items-center justify-center overflow-hidden flex-shrink-0">
          {data.profileImageUrl ? (
            <img
              src={`http://localhost:8080${data.profileImageUrl}`}
              alt={`${data.name} 프로필`}
              className="w-full h-full object-cover"
            />
          ) : (
            <User size={28} className="text-gray-300" />
          )}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{data.name}</h1>
          <p className="text-sm text-gray-500">
            {data.categoryName} &middot;{' '}
            {new Date(data.createdAt).toLocaleDateString('ko-KR')}
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
          {error}
        </div>
      )}

      {/* Profile image large view */}
      {data.profileImageUrl && (
        <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
            <img
              src={`http://localhost:8080${data.profileImageUrl}`}
              alt={`${data.name} 프로필`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold text-gray-900">{data.name}</h2>
            <p className="text-sm text-gray-500 mt-1">{data.categoryName}</p>
            <span
              className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-medium ${
                STATUS_COLORS[data.status] ?? 'bg-gray-100 text-gray-600'
              }`}
            >
              {STATUS_LABELS[data.status] ?? data.status}
            </span>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: basic info */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            기본 정보
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {infoItems.map((item) => (
              <div key={item.label}>
                <dt className="text-xs font-medium text-gray-500 mb-1">
                  {item.label}
                </dt>
                <dd className="text-sm text-gray-900">
                  {item.value || '-'}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: status */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">상태</h2>
          <div className="space-y-4">
            <div>
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  STATUS_COLORS[data.status] ?? 'bg-gray-100 text-gray-600'
                }`}
              >
                {STATUS_LABELS[data.status] ?? data.status}
              </span>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                상태 변경
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm bg-white focus:border-artive-green focus:ring-2 focus:ring-artive-green/20 outline-none"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_LABELS[s]}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={handleStatusSave}
              disabled={saving || selectedStatus === data.status}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-artive-green text-white rounded-lg hover:bg-artive-green/90 disabled:opacity-50 transition-colors text-sm font-medium"
            >
              {saving ? (
                <Loader2 size={16} className="animate-spin" />
              ) : saveSuccess ? (
                <CheckCircle2 size={16} />
              ) : (
                <Save size={16} />
              )}
              {saving
                ? '저장 중...'
                : saveSuccess
                  ? '저장 완료'
                  : '상태 변경'}
            </button>
          </div>
        </div>
      </div>

      {/* Additional fields */}
      {data.fieldValues && data.fieldValues.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            카테고리별 추가 정보
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.fieldValues.map((f) => (
              <div key={f.id}>
                <dt className="text-xs font-medium text-gray-500 mb-1">
                  {f.fieldLabel}
                </dt>
                <dd className="text-sm text-gray-900">{f.value || '-'}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* Consents */}
      {data.consents && data.consents.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            동의 내역
          </h2>
          <div className="space-y-2">
            {data.consents.map((c, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <CheckCircle2
                  size={18}
                  className={
                    c.isAgreed ? 'text-artive-green' : 'text-gray-300'
                  }
                />
                <span
                  className={c.isAgreed ? 'text-gray-900' : 'text-gray-400'}
                >
                  {CONSENT_LABELS[c.consentType] ?? c.consentType}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
