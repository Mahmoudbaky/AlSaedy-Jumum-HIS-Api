import { request } from './http';
import type {
  SafeBusiness,
  StaffUser,
  TokenPair,
  BusinessWithApiKeys,
  CreateBusinessResult,
  BusinessStatus,
  OtpChallenge,
} from './types';

export const staffLogin = (email: string, password: string) =>
  request<OtpChallenge>('/auth/login', {
    method: 'POST',
    body: { email, password },
  });

export const staffVerifyOtp = (email: string, code: string) =>
  request<{ user: StaffUser; tokens: TokenPair }>('/auth/verify-otp', {
    method: 'POST',
    body: { email, code },
  });

export const staffResendOtp = (email: string) =>
  request<null>('/auth/resend-otp', { method: 'POST', body: { email } });

export const staffForgotPassword = (email: string) =>
  request<null>('/auth/forgot-password', { method: 'POST', body: { email } });

export const staffResetPassword = (data: {
  email: string;
  code: string;
  newPassword: string;
  confirmPassword: string;
}) => request<null>('/auth/reset-password', { method: 'POST', body: data });

export const staffRefresh = (refreshToken: string) =>
  request<TokenPair>('/auth/refresh', { method: 'POST', body: { refreshToken } });

export const staffLogout = (refreshToken: string) =>
  request<null>('/auth/logout', { method: 'POST', body: { refreshToken } });

export const createBusiness = (
  token: string,
  data: { name: string; email: string; contactName?: string }
) => request<CreateBusinessResult>('/businesses', { method: 'POST', body: data, token });

export const listBusinesses = (token: string) =>
  request<SafeBusiness[]>('/businesses', { token });

export const getBusinessById = (token: string, id: string) =>
  request<BusinessWithApiKeys>(`/businesses/${id}`, { token });

export const updateBusinessStatus = (token: string, id: string, status: BusinessStatus) =>
  request<SafeBusiness>(`/businesses/${id}/status`, { method: 'PATCH', body: { status }, token });

export const confirmBusiness = (token: string, id: string) =>
  request<SafeBusiness>(`/businesses/${id}/confirm`, { method: 'PATCH', token });

export const setIpPermission = (token: string, id: string, canProvideIp: boolean) =>
  request<SafeBusiness>(`/businesses/${id}/ip-permission`, {
    method: 'PATCH',
    body: { canProvideIp },
    token,
  });
