// Mirrors the backend's SafeBusiness / SafeApiKey / TokenPair shapes exactly
// (see AlSaedy-HIS-Backend/src/shared/types/index.ts and modules/businesses/*).

export type BusinessStatus = 'active' | 'suspended';
export type ApiKeyStatus = 'active' | 'expiring' | 'expired' | 'revoked';

export interface SafeBusiness {
  id: string;
  public_id: string;
  name: string;
  email: string;
  contact_name: string | null;
  status: BusinessStatus;
  confirmed: boolean;
  can_provide_ip: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface BusinessIp {
  id: string;
  business_id: string;
  ip_cidr: string;
  label: string | null;
  created_at: string;
}

// Returned by step-1 login when an OTP has been emailed (no tokens yet)
export interface OtpChallenge {
  otpRequired: true;
  email: string;
}

export interface SafeApiKey {
  id: string;
  business_id: string;
  status: ApiKeyStatus;
  issued_at: string;
  expires_at: string;
  warning_sent_at: string | null;
  revoked_at: string | null;
  rotated_from_id: string | null;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export interface StaffUser {
  id: string;
  username: string;
  email: string;
  branch: string;
  role: string | null;
}

export interface GenerateApiKeyResult {
  apiKey: string;
  record: SafeApiKey;
}

export interface BusinessWithApiKeys {
  business: SafeBusiness;
  apiKeys: SafeApiKey[];
  ips: BusinessIp[];
}

export interface CreateBusinessResult {
  business: SafeBusiness;
  tempPassword: string;
}
