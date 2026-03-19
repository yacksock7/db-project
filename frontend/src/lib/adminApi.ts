const API_BASE = '/api';

function authHeaders(token: string): HeadersInit {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `HTTP ${res.status}`);
  }
  return res.json();
}

// ── Auth ──────────────────────────────────────────────────────

export async function adminLogin(
  username: string,
  password: string
): Promise<{ token: string; name: string; role: string }> {
  const res = await fetch(`${API_BASE}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) throw new Error('로그인 실패');
  return res.json();
}

// ── Categories ────────────────────────────────────────────────

export async function fetchAdminCategories(token: string) {
  const res = await fetch(`${API_BASE}/admin/categories`, {
    headers: authHeaders(token),
  });
  return handleResponse<any[]>(res);
}

export async function fetchAdminCategory(token: string, id: number) {
  const res = await fetch(`${API_BASE}/admin/categories/${id}`, {
    headers: authHeaders(token),
  });
  return handleResponse<any>(res);
}

export async function createCategory(token: string, data: any) {
  const res = await fetch(`${API_BASE}/admin/categories`, {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
  return handleResponse<any>(res);
}

export async function updateCategory(token: string, id: number, data: any) {
  const res = await fetch(`${API_BASE}/admin/categories/${id}`, {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
  return handleResponse<any>(res);
}

export async function deleteCategory(token: string, id: number) {
  const res = await fetch(`${API_BASE}/admin/categories/${id}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error('카테고리 삭제 실패');
}

export async function addCategoryField(
  token: string,
  categoryId: number,
  data: any
) {
  const res = await fetch(
    `${API_BASE}/admin/categories/${categoryId}/fields`,
    {
      method: 'POST',
      headers: authHeaders(token),
      body: JSON.stringify(data),
    }
  );
  return handleResponse<any>(res);
}

export async function updateCategoryField(
  token: string,
  fieldId: number,
  data: any
) {
  const res = await fetch(`${API_BASE}/admin/categories/fields/${fieldId}`, {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(data),
  });
  return handleResponse<any>(res);
}

export async function deleteCategoryField(token: string, fieldId: number) {
  const res = await fetch(`${API_BASE}/admin/categories/fields/${fieldId}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error('필드 삭제 실패');
}

// ── Applicants ────────────────────────────────────────────────

export async function fetchAdminApplicants(
  token: string,
  params: {
    categoryId?: number;
    status?: string;
    page?: number;
    size?: number;
    search?: string;
  }
) {
  const query = new URLSearchParams();
  if (params.categoryId) query.set('categoryId', String(params.categoryId));
  if (params.status) query.set('status', params.status);
  if (params.page !== undefined) query.set('page', String(params.page));
  if (params.size) query.set('size', String(params.size));
  if (params.search) query.set('search', params.search);

  const res = await fetch(`${API_BASE}/admin/applicants?${query.toString()}`, {
    headers: authHeaders(token),
  });
  return handleResponse<{
    content: any[];
    totalPages: number;
    totalElements: number;
    number: number;
  }>(res);
}

export async function fetchAdminApplicant(token: string, id: number) {
  const res = await fetch(`${API_BASE}/admin/applicants/${id}`, {
    headers: authHeaders(token),
  });
  return handleResponse<any>(res);
}

export async function updateApplicantStatus(
  token: string,
  id: number,
  status: string
) {
  const res = await fetch(`${API_BASE}/admin/applicants/${id}`, {
    method: 'PATCH',
    headers: authHeaders(token),
    body: JSON.stringify({ status }),
  });
  return handleResponse<any>(res);
}

export async function bulkUpdateStatus(
  token: string,
  ids: number[],
  status: string
) {
  const res = await fetch(`${API_BASE}/admin/applicants/bulk-status`, {
    method: 'PATCH',
    headers: authHeaders(token),
    body: JSON.stringify({ ids, status }),
  });
  return handleResponse<any>(res);
}

export async function fetchDashboard(token: string) {
  const res = await fetch(`${API_BASE}/admin/applicants/dashboard`, {
    headers: authHeaders(token),
  });
  return handleResponse<any>(res);
}

// ── Public ────────────────────────────────────────────────────

export async function fetchActiveCategories() {
  const res = await fetch(`${API_BASE}/categories`);
  return handleResponse<any[]>(res);
}

export async function fetchCategoryDetail(id: number) {
  const res = await fetch(`${API_BASE}/categories/${id}`);
  return handleResponse<any>(res);
}

export async function submitApplicant(data: any, profileImage?: File | null) {
  const formData = new FormData();
  formData.append('data', new Blob([JSON.stringify(data)], { type: 'application/json' }));
  if (profileImage) {
    formData.append('profileImage', profileImage);
  }

  const res = await fetch(`${API_BASE}/applicants`, {
    method: 'POST',
    body: formData,
  });
  return handleResponse<any>(res);
}
