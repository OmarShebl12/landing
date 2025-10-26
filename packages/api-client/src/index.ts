// Client
export { apiClient, apiRequest, handleApiError, tokenManager } from './lib/client';
export type { ApiError } from './lib/client';

// Auth
export { authApi, LoginSchema, SignupSchema } from './endpoints/auth';
export type { LoginRequest, SignupRequest, AuthResponse, User } from './endpoints/auth';

// Hooks
export {
  useLogin,
  useSignup,
  useLogout,
  useCurrentUser,
  useForgotPassword,
  useResetPassword,
  useVerifyEmail,
  useAuth,
  authKeys,
} from './hooks/useAuth';
