import { useState, useEffect, useRef, type FormEvent, type ChangeEvent } from 'react'
import { CheckCircle2, Camera, X } from 'lucide-react'
import { fetchActiveCategories, fetchCategoryDetail, submitApplicant } from '@/lib/adminApi'
import { cn } from '@/lib/utils'

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(el)
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}

interface CategorySummary {
  id: number
  name: string
  description: string
}

interface FieldDef {
  id: number
  fieldLabel: string
  fieldName: string
  fieldType: string
  isRequired: boolean
  displayOrder: number
  options: string
}


export default function ContactPage() {
  const formSection = useInView()

  // Categories
  const [categories, setCategories] = useState<CategorySummary[]>([])
  const [loadingCategories, setLoadingCategories] = useState(true)
  const [selectedCategoryId, setSelectedCategoryId] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<CategorySummary | null>(null)
  const [fields, setFields] = useState<FieldDef[]>([])
  const [loadingFields, setLoadingFields] = useState(false)

  // Common fields
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [gender, setGender] = useState('')
  const [region, setRegion] = useState('')

  // Dynamic field values
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({})

  // Profile image (optional)
  const [profileImage, setProfileImage] = useState<File | null>(null)
  const [profilePreview, setProfilePreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('이미지 파일만 업로드 가능합니다.')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('파일 크기는 10MB 이하만 가능합니다.')
      return
    }
    setProfileImage(file)
    setProfilePreview(URL.createObjectURL(file))
  }

  function removeImage() {
    setProfileImage(null)
    if (profilePreview) URL.revokeObjectURL(profilePreview)
    setProfilePreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  // Consents
  const [consentPrivacy, setConsentPrivacy] = useState(false)
  const [consentThirdParty, setConsentThirdParty] = useState(false)
  const [consentMarketing, setConsentMarketing] = useState(false)

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    setLoadingCategories(true)
    fetchActiveCategories()
      .then(setCategories)
      .catch(() => setError('카테고리를 불러오지 못했습니다.'))
      .finally(() => setLoadingCategories(false))
  }, [])

  async function handleCategoryChange(catId: string) {
    setSelectedCategoryId(catId)
    if (!catId) {
      setSelectedCategory(null)
      setFields([])
      return
    }
    const cat = categories.find((c) => c.id === Number(catId))
    if (!cat) return
    setSelectedCategory(cat)
    setLoadingFields(true)
    setError('')
    try {
      const detail = await fetchCategoryDetail(cat.id)
      const sorted = (detail.fields || []).sort(
        (a: FieldDef, b: FieldDef) => a.displayOrder - b.displayOrder
      )
      setFieldValues({})
      setFields(sorted)
    } catch {
      setError('카테고리 정보를 불러오지 못했습니다.')
    } finally {
      setLoadingFields(false)
    }
  }

  function handleFieldChange(fieldName: string, value: string) {
    setFieldValues((prev) => ({ ...prev, [fieldName]: value }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!selectedCategory) {
      setError('지원 분야를 선택해주세요.')
      return
    }
    if (!consentPrivacy) {
      setError('개인정보 수집 동의는 필수입니다.')
      return
    }
    setError('')
    setSubmitting(true)
    try {
      await submitApplicant({
        categoryId: selectedCategory.id,
        name,
        phone,
        email,
        birthDate: birthDate || null,
        gender: gender || null,
        region: region || null,
        fieldValues: Object.entries(fieldValues)
          .filter(([, v]) => v)
          .map(([fn, value]) => {
            const f = fields.find((fd) => fd.fieldName === fn)
            return { categoryFieldId: f?.id, value }
          }),
        consents: [
          { consentType: 'COLLECTION', isAgreed: consentPrivacy },
          { consentType: 'THIRD_PARTY', isAgreed: consentThirdParty },
          { consentType: 'MARKETING', isAgreed: consentMarketing },
        ],
      }, profileImage)
      setSuccess(true)
    } catch (err: any) {
      setError(err.message || '제출에 실패했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  function renderField(field: FieldDef) {
    const value = fieldValues[field.fieldName] || ''
    const cls =
      'w-full px-4 py-3 bg-gray-50 border border-gray-200 text-artive-dark placeholder-gray-400 focus:outline-none focus:border-artive-green focus:ring-1 focus:ring-artive-green transition-all duration-300 text-sm'

    switch (field.fieldType) {
      case 'textarea':
        return (
          <textarea value={value} onChange={(e) => handleFieldChange(field.fieldName, e.target.value)}
            required={field.isRequired} rows={3} className={`${cls} resize-none`} />
        )
      case 'select': {
        let opts: string[] = []
        try { opts = JSON.parse(field.options) } catch { opts = field.options.split(',').map((o) => o.trim()).filter(Boolean) }
        return (
          <select value={value} onChange={(e) => handleFieldChange(field.fieldName, e.target.value)}
            required={field.isRequired} className={`${cls} bg-gray-50`}>
            <option value="">선택하세요</option>
            {opts.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        )
      }
      case 'number':
        return <input type="number" value={value} onChange={(e) => handleFieldChange(field.fieldName, e.target.value)}
          required={field.isRequired} className={cls} />
      case 'date':
        return <input type="date" value={value} onChange={(e) => handleFieldChange(field.fieldName, e.target.value)}
          required={field.isRequired} className={cls} />
      default:
        return <input type="text" value={value} onChange={(e) => handleFieldChange(field.fieldName, e.target.value)}
          required={field.isRequired} className={cls} />
    }
  }

  const inputClass =
    'w-full px-4 py-3 bg-gray-50 border border-gray-200 text-artive-dark placeholder-gray-400 focus:outline-none focus:border-artive-green focus:ring-1 focus:ring-artive-green transition-all duration-300 text-sm'

  return (
    <>
      {/* Hero Banner */}
      <section className="relative h-[50vh] sm:h-[60vh] min-h-[320px] sm:min-h-[400px] flex items-center justify-center bg-artive-darker overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-artive-green/40 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/3 w-60 h-60 bg-artive-blue/30 rounded-full blur-[100px]" />
        </div>
        <div className="relative z-10 text-center section-padding">
          <div className="green-accent-line mx-auto mb-6" />
          <h1 className="font-montserrat text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter">
            CONTACT
          </h1>
          <p className="mt-3 sm:mt-4 text-white/50 text-sm sm:text-lg px-4">지원 분야를 선택하고 상담을 신청해 주세요</p>
        </div>
      </section>

      {/* Content */}
      <section ref={formSection.ref} className="py-12 sm:py-20 lg:py-28 bg-white section-padding">
        <div className="max-w-2xl mx-auto">
            <div
              className={cn(
                'transition-all duration-700',
                formSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
            >
              {success ? (
                <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center animate-fade-in">
                  <div className="w-20 h-20 rounded-full bg-artive-green/10 flex items-center justify-center mb-6">
                    <CheckCircle2 size={40} className="text-artive-green" />
                  </div>
                  <h3 className="text-2xl font-bold text-artive-dark">지원이 완료되었습니다</h3>
                  <p className="mt-4 text-gray-500 max-w-md">
                    소중한 정보를 남겨주셔서 감사합니다.<br />빠른 시일 내에 연락드리겠습니다.
                  </p>
                  <button
                    onClick={() => {
                      setSuccess(false)
                      setName(''); setPhone(''); setEmail(''); setBirthDate(''); setGender(''); setRegion('')
                      setSelectedCategoryId(''); setSelectedCategory(null); setFields([]); setFieldValues({})
                      removeImage()
                      setConsentPrivacy(false); setConsentThirdParty(false); setConsentMarketing(false)
                    }}
                    className="mt-8 text-artive-green font-semibold text-sm tracking-wider uppercase hover:underline"
                  >
                    추가 지원하기
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <div className="green-accent-line mb-4 sm:mb-6" />
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-artive-dark">상담 신청</h2>
                  </div>

                  {error && (
                    <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">{error}</div>
                  )}

                  {/* 프로필 이미지 (옵션) */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-artive-dark tracking-wider uppercase border-b border-gray-100 pb-2">
                      프로필 사진 <span className="text-gray-400 normal-case tracking-normal font-normal">(선택)</span>
                    </h3>
                    <div className="flex items-center gap-5">
                      <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden flex-shrink-0">
                        {profilePreview ? (
                          <>
                            <img src={profilePreview} alt="프로필 미리보기" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={removeImage}
                              className="absolute top-0 right-0 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                            >
                              <X size={14} />
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="flex flex-col items-center gap-1 text-gray-400 hover:text-artive-green transition-colors"
                          >
                            <Camera size={24} />
                            <span className="text-[10px]">사진 추가</span>
                          </button>
                        )}
                      </div>
                      <div className="text-xs text-gray-400 leading-relaxed">
                        <p>지원 시 참고할 프로필 사진을 등록해 주세요.</p>
                        <p className="mt-1">JPG, PNG / 최대 10MB</p>
                        {!profilePreview && (
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="mt-2 text-artive-green font-medium hover:underline"
                          >
                            파일 선택
                          </button>
                        )}
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </div>
                  </div>

                  {/* 기본 정보 */}
                  <div className="space-y-5">
                    <h3 className="text-sm font-semibold text-artive-dark tracking-wider uppercase border-b border-gray-100 pb-2">
                      기본 정보
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-artive-dark mb-2">
                          이름 <span className="text-artive-green">*</span>
                        </label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                          required placeholder="홍길동" className={inputClass} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-artive-dark mb-2">
                          연락처 <span className="text-artive-green">*</span>
                        </label>
                        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                          required placeholder="010-0000-0000" className={inputClass} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-artive-dark mb-2">
                          이메일 <span className="text-artive-green">*</span>
                        </label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                          required placeholder="example@email.com" className={inputClass} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-artive-dark mb-2">생년월일</label>
                        <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)}
                          className={inputClass} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-artive-dark mb-2">성별</label>
                        <select value={gender} onChange={(e) => setGender(e.target.value)}
                          className={`${inputClass} bg-gray-50`}>
                          <option value="">선택하세요</option>
                          <option value="남성">남성</option>
                          <option value="여성">여성</option>
                          <option value="기타">기타</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-artive-dark mb-2">거주 지역</label>
                        <input type="text" value={region} onChange={(e) => setRegion(e.target.value)}
                          placeholder="서울시 강남구" className={inputClass} />
                      </div>
                    </div>
                  </div>

                  {/* 분야 선택 */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-artive-dark tracking-wider uppercase border-b border-gray-100 pb-2">
                      지원 분야 <span className="text-artive-green">*</span>
                    </h3>
                    <select
                      value={selectedCategoryId}
                      onChange={(e) => handleCategoryChange(e.target.value)}
                      required
                      disabled={loadingCategories}
                      className={cn(inputClass, 'bg-gray-50', loadingCategories && 'opacity-50')}
                    >
                      <option value="">
                        {loadingCategories ? '불러오는 중...' : '지원 분야를 선택해주세요'}
                      </option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}{cat.description ? ` - ${cat.description}` : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* 추가 정보 */}
                  {selectedCategory && fields.length > 0 && (
                    <div className={cn('space-y-4 transition-opacity duration-300', loadingFields ? 'opacity-40' : 'opacity-100')}>
                      <h3 className="text-sm font-semibold text-artive-dark tracking-wider uppercase border-b border-gray-100 pb-2">
                        추가 정보
                        <span className="ml-2 text-artive-green normal-case tracking-normal font-medium">
                          {selectedCategory.name}
                        </span>
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {fields.map((field) => (
                          <div key={field.id} className={field.fieldType === 'textarea' ? 'sm:col-span-2' : ''}>
                            <label className="block text-sm font-medium text-artive-dark mb-2">
                              {field.fieldLabel}
                              {field.isRequired && <span className="text-artive-green ml-0.5">*</span>}
                            </label>
                            {renderField(field)}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 동의 */}
                  {selectedCategory && (
                    <div className="space-y-3">
                      <h3 className="text-sm font-semibold text-artive-dark tracking-wider uppercase border-b border-gray-100 pb-2">
                        약관 동의
                      </h3>
                      <label className="flex items-start gap-3 p-3 border border-gray-100 hover:border-artive-green/30 transition-colors cursor-pointer">
                        <input type="checkbox" checked={consentPrivacy} onChange={(e) => setConsentPrivacy(e.target.checked)}
                          className="mt-0.5 w-4 h-4 rounded border-gray-300 text-artive-green focus:ring-artive-green" />
                        <div>
                          <span className="text-sm font-medium text-artive-dark">
                            개인정보 수집 및 이용 동의 <span className="text-red-500">(필수)</span>
                          </span>
                          <p className="text-xs text-gray-400 mt-1">
                            수집 항목: 이름, 연락처, 이메일, 생년월일, 성별, 지역 및 추가 정보 | 보유 기간: 1년
                          </p>
                        </div>
                      </label>
                      <label className="flex items-start gap-3 p-3 border border-gray-100 hover:border-artive-green/30 transition-colors cursor-pointer">
                        <input type="checkbox" checked={consentThirdParty} onChange={(e) => setConsentThirdParty(e.target.checked)}
                          className="mt-0.5 w-4 h-4 rounded border-gray-300 text-artive-green focus:ring-artive-green" />
                        <div>
                          <span className="text-sm font-medium text-artive-dark">
                            제3자 정보 제공 동의 <span className="text-gray-400">(선택)</span>
                          </span>
                          <p className="text-xs text-gray-400 mt-1">파트너 매니지먼트사에 이름, 연락처, 이메일 제공</p>
                        </div>
                      </label>
                      <label className="flex items-start gap-3 p-3 border border-gray-100 hover:border-artive-green/30 transition-colors cursor-pointer">
                        <input type="checkbox" checked={consentMarketing} onChange={(e) => setConsentMarketing(e.target.checked)}
                          className="mt-0.5 w-4 h-4 rounded border-gray-300 text-artive-green focus:ring-artive-green" />
                        <div>
                          <span className="text-sm font-medium text-artive-dark">
                            마케팅 수신 동의 <span className="text-gray-400">(선택)</span>
                          </span>
                          <p className="text-xs text-gray-400 mt-1">오디션, 캐스팅 소식을 SMS/이메일로 수신</p>
                        </div>
                      </label>
                    </div>
                  )}

                  {/* 제출 */}
                  <button
                    type="submit"
                    disabled={submitting || !consentPrivacy || !selectedCategory}
                    className={cn(
                      'btn-primary w-full md:w-auto text-base',
                      (submitting || !consentPrivacy || !selectedCategory) && 'opacity-50 cursor-not-allowed'
                    )}
                  >
                    {submitting ? '제출 중...' : '상담 신청하기'}
                  </button>
                </form>
              )}
            </div>
        </div>
      </section>
    </>
  )
}
