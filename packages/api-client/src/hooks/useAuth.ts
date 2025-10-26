import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authApi, LoginRequest, SignupRequest, User } from '../endpoints/auth';
import { useRouter } from 'next/navigation';
import { handleApiError } from '../lib/client';

// Query keys
export const authKeys = {
  all: ['auth'] as const,
  user: () => [...authKeys.all, 'user'] as const,
};

// Hooks
export function useLogin() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (data: LoginRequest) => authApi.login(data),
    onSuccess: (data) => {
      queryClient.setQueryData(authKeys.user(), data.user);
      
      // Redirect based on role
      if (data.user.role === 'STUDENT') {
        router.push('/student/dashboard');
      } else if (data.user.role === 'TUTOR') {
        router.push('/tutor/dashboard');
      }
    },
    onError: (error) => {
      const apiError = handleApiError(error);
      console.error('Login failed:', apiError.message);
    },
  });
}

export function useSignup() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (data: SignupRequest) => authApi.signup(data),
    onSuccess: (data) => {
      queryClient.setQueryData(authKeys.user(), data.user);
      
      // Redirect to onboarding or dashboard
      if (data.user.role === 'STUDENT') {
        router.push('/student/onboarding');
      } else if (data.user.role === 'TUTOR') {
        router.push('/tutor/onboarding');
      }
    },
    onError: (error) => {
      const apiError = handleApiError(error);
      console.error('Signup failed:', apiError.message);
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      queryClient.clear();
      router.push('/');
    },
  });
}

export function useCurrentUser() {
  return useQuery({
    queryKey: authKeys.user(),
    queryFn: () => authApi.getCurrentUser(),
    retry: false,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (email: string) => authApi.forgotPassword(email),
  });
}

export function useResetPassword() {
  const router = useRouter();

  return useMutation({
    mutationFn: ({ token, password }: { token: string; password: string }) =>
      authApi.resetPassword(token, password),
    onSuccess: () => {
      router.push('/login?reset=success');
    },
  });
}

export function useVerifyEmail() {
  return useMutation({
    mutationFn: (token: string) => authApi.verifyEmail(token),
  });
}

// Auth state hook
export function useAuth() {
  const { data: user, isLoading, error } = useCurrentUser();
  
  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    error,
  };
}
