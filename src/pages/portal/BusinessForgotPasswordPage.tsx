import { ForgotPasswordFlow } from '@/components/auth/ForgotPasswordFlow';
import * as businessApi from '@/lib/businessApi';

export function BusinessForgotPasswordPage() {
  return (
    <ForgotPasswordFlow
      title="Reset your password"
      loginPath="/portal/login"
      onRequestCode={businessApi.businessForgotPassword}
      onReset={businessApi.businessResetPassword}
    />
  );
}
