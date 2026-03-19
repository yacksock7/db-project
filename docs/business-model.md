# ARTIVE DB 수집 플랫폼 - 비즈니스 모델

## 1. 개요

엔터테인먼트/매니지먼트 업계를 위한 **아웃바운드 고객 DB 수집 플랫폼**.
배우, 모델, 키즈 등 지망생 데이터를 수집하여 아티브 같은 매니지먼트사에 B2B로 판매한다.

---

## 2. 비즈니스 구조

```
[지망생] → 플랫폼에 상담 신청 → [DB 수집] → 카테고리별 정제 → [매니지먼트사에 판매]
```

### 수집 대상 (B2C)
플랫폼을 통해 상담/지원하는 지망생들

### 구매 대상 (B2B)
- 배우 매니지먼트사 (아티브 등)
- 모델 에이전시
- 키즈 모델 에이전시
- 연기학원 / 보컬학원
- 광고 캐스팅 업체

---

## 3. 수집 대상 카테고리

| 카테고리 | 설명 | 주요 수집 정보 |
|----------|------|----------------|
| **배우 지망생** | 연기에 관심 있는 성인 | 연기 경험, 희망 장르, 프로필 사진 |
| **모델 지망생** | 패션/광고 모델 지망 | 키, 체중, 사이즈, 포트폴리오 |
| **키즈 (아동)** | 아역배우/키즈모델 지망 | 나이, 보호자 정보, 경험 유무 |
| **시니어** | 중장년 배우/모델 지망 | 연령대, 경력, 가능 분야 |
| **크리에이터** | 유튜브/틱톡 등 1인 미디어 | 채널 URL, 구독자 수, 장르 |
| **보컬/댄서** | 가수/댄서 지망생 | 장르, 경력, 영상 URL |

---

## 4. 공통 수집 데이터 항목

### 기본 정보 (필수)
- 이름
- 연락처 (전화번호)
- 이메일
- 나이 / 생년월일
- 성별
- 거주 지역

### 카테고리별 추가 정보
- 지원 분야 (배우/모델/키즈/시니어/크리에이터/보컬댄서)
- 신체 정보 (키, 체중) - 모델/배우
- 경력 유무 및 상세
- 프로필 사진 (1장 이상)
- 자기소개 / 지원 동기
- 보호자 연락처 (키즈의 경우 필수)

### 마케팅 동의
- 개인정보 수집 동의
- 제3자 제공 동의 (B2B 판매를 위해 필수)
- 마케팅 수신 동의

---

## 5. 플랫폼 기능

### 프론트엔드 (지망생 대상)
- **랜딩 페이지** - 카테고리별 지원 페이지
- **상담 신청 폼** - 카테고리에 따라 동적으로 필드 변경
- **프로필 등록** - 사진 업로드, 포트폴리오 등록
- **성공 사례 / 후기** - 신뢰도 확보용 콘텐츠

### 백엔드 (관리자 대상)
- **DB 대시보드** - 카테고리별 수집 현황
- **필터/검색** - 나이, 지역, 카테고리, 경력 등으로 필터링
- **데이터 내보내기** - CSV/Excel 다운로드
- **구매사 관리** - B2B 고객(매니지먼트사) 관리

---

## 6. 수익 모델

| 모델 | 설명 |
|------|------|
| **건당 판매** | DB 1건당 과금 (ex. 건당 3,000~10,000원) |
| **월 구독** | 월 정액제로 일정 건수 제공 (ex. 월 30만원 / 100건) |
| **카테고리 프리미엄** | 키즈/시니어 등 희소 카테고리는 할증 |
| **독점 판매** | 특정 기간 해당 DB를 단독 제공 시 프리미엄 |

---

## 7. 기술 스택

| 구분 | 기술 |
|------|------|
| Backend | Java 21, Spring Boot 3.5, Spring Data JPA |
| Database | PostgreSQL |
| Frontend | React 19, TypeScript, Tailwind CSS |
| Infra | (TBD) |

---

## 8. 어드민 페이지

### 8-1. 카테고리 관리
어드민에서 카테고리를 **동적으로 추가/수정/삭제**할 수 있다.
카테고리가 변경되면 프론트엔드 상담 신청 폼에 자동 반영된다.

| 기능 | 설명 |
|------|------|
| **카테고리 CRUD** | 이름, 설명, 활성/비활성 상태, 정렬 순서 |
| **수집 필드 설정** | 카테고리별로 어떤 필드를 보여줄지 동적 설정 |
| **필드 타입 지원** | 텍스트, 숫자, 선택(드롭다운), 파일업로드, 날짜, 텍스트영역 |
| **필수/선택 설정** | 각 필드의 필수 여부 지정 |

**예시: "키즈 모델" 카테고리 필드 설정**
```
[공통] 이름(필수), 연락처(필수), 이메일(필수), 생년월일(필수), 성별(필수), 거주지역(필수)
[추가] 보호자명(필수), 보호자연락처(필수), 키(선택), 체중(선택), 경험유무(필수), 프로필사진(필수)
```

### 8-2. 수집 DB 관리

| 기능 | 설명 |
|------|------|
| **목록 조회** | 전체 지원자 리스트 (페이지네이션) |
| **카테고리 필터** | 카테고리별 조회 |
| **상세 필터** | 나이, 성별, 지역, 경력유무, 등록일 등 |
| **검색** | 이름, 연락처, 이메일 키워드 검색 |
| **상세 보기** | 지원자 개별 정보 + 첨부파일 확인 |
| **상태 관리** | 신규 / 확인완료 / 판매완료 / 제외 |
| **CSV/Excel 내보내기** | 필터 조건에 맞는 데이터 다운로드 |
| **일괄 상태 변경** | 체크박스 선택 후 일괄 처리 |

### 8-3. 대시보드

| 위젯 | 내용 |
|-------|------|
| **총 수집 건수** | 전체 / 오늘 / 이번 주 / 이번 달 |
| **카테고리별 현황** | 도넛 차트 - 카테고리별 비율 |
| **일별 수집 추이** | 라인 차트 - 최근 30일 일별 수집 건수 |
| **상태별 현황** | 신규 / 확인완료 / 판매완료 건수 |
| **최근 지원자** | 최신 10건 빠른 조회 |

### 8-4. 어드민 접근

- `/admin` 경로로 분리
- 어드민 로그인 (ID/PW)
- 추후 권한 관리 확장 가능

---

## 9. DB 스키마

### 현재
- `consultations` - 기본 상담 신청 (이름, 연락처, 이메일, 메시지)
- `portfolios` - 포트폴리오
- `service_items` - 서비스 항목

### 확장

```
categories (카테고리 마스터)
├── id (PK)
├── name (VARCHAR) - "배우 지망생", "키즈 모델" 등
├── description (TEXT)
├── is_active (BOOLEAN) - 활성/비활성
├── display_order (INT) - 정렬 순서
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)

category_fields (카테고리별 수집 필드)
├── id (PK)
├── category_id (FK → categories)
├── field_name (VARCHAR) - "height", "guardian_name" 등
├── field_label (VARCHAR) - "키", "보호자명" 등
├── field_type (VARCHAR) - text, number, select, file, date, textarea
├── is_required (BOOLEAN)
├── display_order (INT)
├── options (TEXT/JSON) - select 타입일 경우 선택지 목록
└── created_at (TIMESTAMP)

applicants (지원자 = 수집 DB)
├── id (PK)
├── category_id (FK → categories)
├── name (VARCHAR)
├── phone (VARCHAR)
├── email (VARCHAR)
├── birth_date (DATE)
├── gender (VARCHAR)
├── region (VARCHAR)
├── status (VARCHAR) - NEW, CONFIRMED, SOLD, EXCLUDED
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)

applicant_field_values (지원자의 동적 필드 값)
├── id (PK)
├── applicant_id (FK → applicants)
├── category_field_id (FK → category_fields)
├── value (TEXT) - 값 저장
└── created_at (TIMESTAMP)

applicant_files (첨부파일)
├── id (PK)
├── applicant_id (FK → applicants)
├── category_field_id (FK → category_fields) - 어떤 필드의 파일인지
├── file_name (VARCHAR)
├── file_path (VARCHAR)
├── file_size (BIGINT)
└── created_at (TIMESTAMP)

admin_users (어드민 계정)
├── id (PK)
├── username (VARCHAR, UNIQUE)
├── password (VARCHAR) - BCrypt 해시
├── name (VARCHAR)
├── role (VARCHAR) - SUPER_ADMIN, ADMIN
└── created_at (TIMESTAMP)

consents (개인정보 동의 이력)
├── id (PK)
├── applicant_id (FK → applicants)
├── consent_type (VARCHAR) - COLLECTION, THIRD_PARTY, MARKETING
├── is_agreed (BOOLEAN)
└── agreed_at (TIMESTAMP)
```

### ERD 관계

```
categories ──1:N──→ category_fields
categories ──1:N──→ applicants
applicants ──1:N──→ applicant_field_values ──N:1──→ category_fields
applicants ──1:N──→ applicant_files
applicants ──1:N──→ consents
```

핵심: `category_fields` + `applicant_field_values` 구조로
**어드민이 카테고리별 수집 항목을 자유롭게 추가/삭제하면 프론트 폼이 자동으로 변경**된다.

---

## 10. 핵심 고려사항

- **개인정보보호법 준수** - 제3자 제공 동의 반드시 확보
- **키즈(미성년자)** - 법정대리인 동의 필수
- **데이터 품질** - 중복 제거, 유효성 검증 (전화번호, 이메일)
- **신뢰도 확보** - 전문적인 랜딩 페이지 + 성공 사례로 지원율 높이기
- **동적 폼** - 어드민 설정 변경 시 프론트엔드 폼이 즉시 반영
