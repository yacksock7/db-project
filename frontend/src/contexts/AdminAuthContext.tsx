import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import { adminLogin as apiLogin } from '@/lib/adminApi';

interface AdminAuth {
  token: string | null;
  name: string | null;
  role: string | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuth | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem('admin_token')
  );
  const [name, setName] = useState<string | null>(
    () => localStorage.getItem('admin_name')
  );
  const [role, setRole] = useState<string | null>(
    () => localStorage.getItem('admin_role')
  );

  const login = useCallback(async (username: string, password: string) => {
    const result = await apiLogin(username, password);
    localStorage.setItem('admin_token', result.token);
    localStorage.setItem('admin_name', result.name);
    localStorage.setItem('admin_role', result.role);
    setToken(result.token);
    setName(result.name);
    setRole(result.role);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_name');
    localStorage.removeItem('admin_role');
    setToken(null);
    setName(null);
    setRole(null);
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{ token, name, role, isAuthenticated: !!token, login, logout }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuth {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  }
  return ctx;
}
