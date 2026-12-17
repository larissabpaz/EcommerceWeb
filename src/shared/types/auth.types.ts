export type UserRole = 'Customer' | 'Admin';

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  role?: number; // 1 = Customer, 2 = Admin
}

export interface LoginRequest {
  email: string;
  password: string;
  twoFactorCode?: string | null;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
  requiresTwoFactor: boolean;
}

export interface TwoFactorSetupResponse {
  secretKey: string;
  qrCodeUri: string;
}

export interface AuthenticatedUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
}
