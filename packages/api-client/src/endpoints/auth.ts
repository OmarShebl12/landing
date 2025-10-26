import { apiRequest, tokenManager } from '../lib/client';
import { z } from 'zod';

// Validation schemas
export const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const SignupSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  role: z.enum(['STUDENT', 'TUTOR']),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

// Types
export type LoginRequest = z.infer<typeof LoginSchema>;
export type SignupRequest = z.infer<typeof SignupSchema>;

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'STUDENT' | 'TUTOR' | 'ADMIN';
  profileImageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

// API endpoints
export const authApi = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await apiRequest<AuthResponse>({
      method: 'POST',
      url: '/auth/login',
      data,
    });
    
    // Store tokens
    tokenManager.setAccessToken(response.accessToken);
    tokenManager.setRefreshToken(response.refreshToken);
    
    return response;
  },

  signup: async (data: SignupRequest): Promise<AuthResponse> => {
    const response = await apiRequest<AuthResponse>({
      method: 'POST',
      url: '/auth/signup',
      data,
    });
    
    // Store tokens
    tokenManager.setAccessToken(response.accessToken);
    tokenManager.setRefreshToken(response.refreshToken);
    
    return response;
  },

  logout: async (): Promise<void> => {
    try {
      await apiRequest({
        method: 'POST',
        url: '/auth/logout',
      });
    } finally {
      tokenManager.clearTokens();
    }
  },

  getCurrentUser: async (): Promise<User> => {
    return apiRequest<User>({
      method: 'GET',
      url: '/auth/me',
    });
  },

  refreshToken: async (refreshToken: string): Promise<AuthResponse> => {
    const response = await apiRequest<AuthResponse>({
      method: 'POST',
      url: '/auth/refresh',
      data: { refreshToken },
    });
    
    tokenManager.setAccessToken(response.accessToken);
    if (response.refreshToken) {
      tokenManager.setRefreshToken(response.refreshToken);
    }
    
    return response;
  },

  forgotPassword: async (email: string): Promise<{ message: string }> => {
    return apiRequest({
      method: 'POST',
      url: '/auth/forgot-password',
      data: { email },
    });
  },

  resetPassword: async (token: string, newPassword: string): Promise<{ message: string }> => {
    return apiRequest({
      method: 'POST',
      url: '/auth/reset-password',
      data: { token, newPassword },
    });
  },

  verifyEmail: async (token: string): Promise<{ message: string }> => {
    return apiRequest({
      method: 'POST',
      url: '/auth/verify-email',
      data: { token },
    });
  },
};
