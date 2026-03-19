import { useEffect, useState, type FormEvent } from 'react';
import {
  fetchActiveCategories,
  fetchCategoryDetail,
  submitApplicant,
} from '@/lib/adminApi';
import { Loader2, CheckCircle2 } from 'lucide-react';

interface CategorySummary {
  id: number;
  name: string;
  description: string;
}

interface FieldDef {
  id: number;
  fieldLabel: string;
  fieldName: string;
  fieldType: string;
  isRequired: boolean;
  displayOrder: number;
  options: string;
}

export default function ApplyPage() {
  const [categories, setCategories] = useState<CategorySummary[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategorySummary | null>(null);
  const [fields, setFields] = useState<FieldDef[]>([]);
  const [loadingFields, setLoadingFields] = useState(false);

  // Common fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [gender, setGender] = useState('');
  const [region, setRegion] = useState('');

  // Dynamic field values
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});

  // Consents
  const [consentPrivacy, setConsentPrivacy] = useState(false);
  const [consentThirdParty, setConsentThirdParty] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setLoadingCategories(true);
    fetchActiveCategories()
      .then(setCategories)
      .catch(() => setError('카테고리를 불러오지 못했습니다.'))
      .finally(() => setLoadingCategories(false));
  }, []);

  async function handleCategoryChange(catId: string) {
    setSelectedCategoryId(catId);
    if (!catId) {
      setSelectedCategory(null);
      setFields([]);
      return;
    }
    const cat = categories.find((c) => c.id === Number(catId));
    if (!cat) return;
    setSelectedCategory(cat);
    setLoadingFields(true);
    setError('');
    try {
      const detail = await fetchCategoryDetail(cat.id);
      const sortedFields = (detail.fields || []).sort(
        (a: FieldDef, b: FieldDef) => a.displayOrder - b.displayOrder
      );
      setFieldValues({});
      setFields(sortedFields);
    } catch {
      setError('카테고리 정보를 불러오지 못했습니다.');
    } finally {
      setLoadingFields(false);
    }
  }

  function handleFieldChange(fieldName: string, value: string) {
    setFieldValues((prev) => ({ ...prev, [fieldName]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!selectedCategory) {
      setError('지원 분야를 선택해주세요.');
      return;
    }
    if (!consentPrivacy) {
      setError('개인정보 수집 동의는 필수입니다.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const payload = {
        categoryId: selectedCategory.id,
        name,
        phone,
        email,
        birthDate: birthDate || null,
        gender: gender || null,
        region: region || null,
        fieldValues: Object.entries(fieldValues)
          .filter(([, v]) => v)
          .map(([fieldName, value]) => {
            const field = fields.find((f) => f.fieldName === fieldName);
            return { categoryFieldId: field?.id, value };
          }),
        consents: [
          { consentType: 'COLLECTION', isAgreed: consentPrivacy },
          { consentType: 'THIRD_PARTY', isAgreed: consentThirdParty },
          { consentType: 'MARKETING', isAgreed: consentMarketing },
        ],
      };
      await submitApplicant(payload);
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || '제출에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setSubmitting(false);
    }
  }

  function renderField(field: FieldDef) {
    const value = fieldValues[field.fieldName] || '';
    const baseClass =
      'w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-artive-green focus:ring-2 focus:ring-artive-green/20 outline-none text-sm transition-colors';

    switch (field.fieldType) {
      case 'textarea':
        return (
          <textarea
            value={value}
            onChange={(e) => handleFieldChange(field.fieldName, e.target.value)}
            required={field.isRequired}
            rows={3}
            className={`${baseClass} resize-none`}
          />
        );
      case 'select': {
        let options: string[] = [];
        try {
          options = JSON.parse(field.options);
        } catch {
          options = field.options
            .split(',')
            .map((o) => o.trim())
            .filter(Boolean);
        }
        return (
          <select
            value={value}
            onChange={(e) => handleFieldChange(field.fieldName, e.target.value)}
            required={field.isRequired}
            className={`${baseClass} bg-white`}
          >
            <option value="">선택하세요</option>
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );
      }
      case 'number':
        return (
          <input
            type="number"
            value={value}
            onChange={(e) => handleFieldChange(field.fieldName, e.target.value)}
            required={field.isRequired}
            className={baseClass}
          />
        );
      case 'date':
        return (
          <input
            type="date"
            value={value}
            onChange={(e) => handleFieldChange(field.fieldName, e.target.value)}
            required={field.isRequired}
            className={baseClass}
          />
        );
      case 'file':
        return (
          <input
            type="file"
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-artive-green/10 file:text-artive-green hover:file:bg-artive-green/20"
          />
        );
      default:
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleFieldChange(field.fieldName, e.target.value)}
            required={field.isRequired}
            className={baseClass}
          />
        );
    }
  }

  // ── 성공 화면 ──
  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-sm p-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-artive-green/10 mb-4">
            <CheckCircle2 className="text-artive-green" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            지원이 완료되었습니다
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            소중한 정보를 남겨주셔서 감사합니다.
            <br />
            빠른 시일 내에 연락드리겠습니다.
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-artive-green text-white rounded-lg hover:bg-artive-green/90 transition-colors text-sm font-medium"
          >
            홈으로 돌아가기
          </a>
        </div>
      </div>
    );
  }

  const inputClass =
    'w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:border-artive-green focus:ring-2 focus:ring-artive-green/20 outline-none text-sm transition-colors';

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 헤더 */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900">지원하기</h1>
          <p className="text-gray-500 mt-2">
            기본 정보를 입력하고 지원 분야를 선택해주세요.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded-lg bg-red-50 text-red-600 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* ── 1. 기본 정보 ── */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4">
              기본 정보
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  이름 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className={inputClass}
                  placeholder="홍길동"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  연락처 <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className={inputClass}
                  placeholder="010-0000-0000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  이메일 <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={inputClass}
                  placeholder="example@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  생년월일
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  성별
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className={`${inputClass} bg-white`}
                >
                  <option value="">선택하세요</option>
                  <option value="남성">남성</option>
                  <option value="여성">여성</option>
                  <option value="기타">기타</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  거주 지역
                </label>
                <input
                  type="text"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className={inputClass}
                  placeholder="서울시 강남구"
                />
              </div>
            </div>
          </div>

          {/* ── 2. 분야 선택 (드롭다운) ── */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4">
              지원 분야 <span className="text-red-500">*</span>
            </h2>
            <div>
                <select
                  value={selectedCategoryId}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  required
                  disabled={loadingCategories}
                  className={`${inputClass} bg-white transition-opacity duration-300 ${loadingCategories ? 'opacity-50' : 'opacity-100'}`}
                >
                  <option value="">
                    {loadingCategories ? '불러오는 중...' : '지원 분야를 선택해주세요'}
                  </option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                      {cat.description ? ` - ${cat.description}` : ''}
                    </option>
                  ))}
                </select>
                {selectedCategory?.description && (
                  <p className="mt-2 text-xs text-gray-400">
                    {selectedCategory.description}
                  </p>
                )}
              </div>
          </div>

          {/* ── 3. 추가 정보 (분야 선택 시 표시) ── */}
          {selectedCategory && (
            <>
              {fields.length > 0 && (
                  <div className={`bg-white rounded-xl shadow-sm p-6 transition-opacity duration-300 ${loadingFields ? 'opacity-40' : 'opacity-100'}`}>
                    <h2 className="text-base font-semibold text-gray-900 mb-1">
                      추가 정보
                    </h2>
                    <p className="text-xs text-gray-400 mb-4">
                      <span className="text-artive-green font-medium">
                        {selectedCategory.name}
                      </span>{' '}
                      분야에 필요한 추가 정보입니다.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {fields.map((field) => (
                        <div
                          key={field.id}
                          className={
                            field.fieldType === 'textarea'
                              ? 'sm:col-span-2'
                              : ''
                          }
                        >
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {field.fieldLabel}
                            {field.isRequired && (
                              <span className="text-red-500 ml-0.5">*</span>
                            )}
                          </label>
                          {renderField(field)}
                        </div>
                      ))}
                    </div>
                  </div>
              )}

              {/* ── 4. 약관 동의 ── */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-base font-semibold text-gray-900 mb-4">
                  약관 동의
                </h2>
                <div className="space-y-3">
                  <label className="flex items-start gap-3 p-3 rounded-lg border border-gray-200 hover:border-artive-green/50 transition-colors cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentPrivacy}
                      onChange={(e) => setConsentPrivacy(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-gray-300 text-artive-green focus:ring-artive-green"
                    />
                    <div>
                      <span className="text-sm font-medium text-gray-900">
                        개인정보 수집 및 이용 동의{' '}
                        <span className="text-red-500">(필수)</span>
                      </span>
                      <p className="text-xs text-gray-500 mt-1">
                        수집 항목: 이름, 연락처, 이메일, 생년월일, 성별, 지역 및
                        추가 입력 정보 | 보유 기간: 1년
                      </p>
                    </div>
                  </label>
                  <label className="flex items-start gap-3 p-3 rounded-lg border border-gray-200 hover:border-artive-green/50 transition-colors cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentThirdParty}
                      onChange={(e) => setConsentThirdParty(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-gray-300 text-artive-green focus:ring-artive-green"
                    />
                    <div>
                      <span className="text-sm font-medium text-gray-900">
                        제3자 정보 제공 동의{' '}
                        <span className="text-gray-400">(선택)</span>
                      </span>
                      <p className="text-xs text-gray-500 mt-1">
                        파트너 매니지먼트사에 이름, 연락처, 이메일 제공
                      </p>
                    </div>
                  </label>
                  <label className="flex items-start gap-3 p-3 rounded-lg border border-gray-200 hover:border-artive-green/50 transition-colors cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentMarketing}
                      onChange={(e) => setConsentMarketing(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-gray-300 text-artive-green focus:ring-artive-green"
                    />
                    <div>
                      <span className="text-sm font-medium text-gray-900">
                        마케팅 수신 동의{' '}
                        <span className="text-gray-400">(선택)</span>
                      </span>
                      <p className="text-xs text-gray-500 mt-1">
                        오디션, 캐스팅 소식을 SMS/이메일로 수신
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              {/* ── 제출 ── */}
              <div className="flex justify-center pb-8">
                <button
                  type="submit"
                  disabled={submitting || !consentPrivacy}
                  className="w-full sm:w-auto px-12 py-3 bg-artive-green text-white rounded-lg hover:bg-artive-green/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-base font-semibold shadow-lg shadow-artive-green/25"
                >
                  {submitting ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 size={18} className="animate-spin" />
                      제출 중...
                    </span>
                  ) : (
                    '지원서 제출하기'
                  )}
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
