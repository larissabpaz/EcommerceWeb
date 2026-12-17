import { httpClient } from '../../../shared/api/httpClient';
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  TwoFactorSetupResponse,
} from '../types/auth.types';

export const authService = {
  register: async (payload: RegisterRequest): Promise<AuthResponse> => {
    const { data } = await httpClient.post<AuthResponse>('/api/Auth/register', payload);
    return data;
  },

  login: async (payload: LoginRequest): Promise<AuthResponse> => {
    const { data } = await httpClient.post<AuthResponse>('/api/Auth/login', payload);
    return data;
  },

  setupTwoFactor: async (): Promise<TwoFactorSetupResponse> => {
    const { data } = await httpClient.post<TwoFactorSetupResponse>('/api/Auth/2fa/setup');
    return data;
  },
};
