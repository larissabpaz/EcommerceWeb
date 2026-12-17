import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { tokenStorage } from '../../shared/utils/tokenStorage';
import { authService } from '../../features/auth/services/authService';
import { AuthContext } from './AuthContext';
import type {
  AuthenticatedUser,
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  UserRole,
} from '../../features/auth/types/auth.types';

function decodeJwtUser(token: string): AuthenticatedUser | null {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const claims = JSON.parse(jsonPayload);

    const isExpired = typeof claims.exp === 'number' && Date.now() >= claims.exp * 1000;
    if (isExpired) {
      return null;
    }

    const nameKey = Object.keys(claims).find(
      (k) => k === 'name' || k === 'unique_name' || k.toLowerCase().endsWith('/name')
    );
    const fullName = (nameKey ? claims[nameKey] : null) ?? 'Usuário';

    const roleKey = Object.keys(claims).find(
      (k) => k === 'role' || k.toLowerCase().endsWith('/role')
    );
    const rawRole = roleKey ? claims[roleKey] : null;
    const role: UserRole =
      rawRole === 'Admin' || rawRole === 2 || rawRole === '2' ? 'Admin' : 'Customer';

    return {
      id: claims.sub ?? claims.nameid ?? '',
      email: claims.email ?? '',
      fullName,
      role,
    };
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthenticatedUser | null>(() => {
    const token = tokenStorage.getAccessToken();
    return token ? decodeJwtUser(token) : null;
  });

  const logout = useCallback(() => {
    tokenStorage.clear();
    setUser(null);
  }, []);

  useEffect(() => {
    window.addEventListener('auth:logout', logout);
    return () => window.removeEventListener('auth:logout', logout);
  }, [logout]);

  const handleAuthSuccess = (response: AuthResponse) => {
    if (!response.requiresTwoFactor && response.accessToken) {
      tokenStorage.setTokens(response.accessToken, response.refreshToken);
      setUser(decodeJwtUser(response.accessToken));
    }
  };

  const login = async (payload: LoginRequest): Promise<AuthResponse> => {
    const response = await authService.login(payload);
    handleAuthSuccess(response);
    return response;
  };

  const register = async (payload: RegisterRequest): Promise<AuthResponse> => {
    const response = await authService.register(payload);
    handleAuthSuccess(response);
    return response;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'Admin',
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
