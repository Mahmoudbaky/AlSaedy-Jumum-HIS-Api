import { ForgotPasswordFlow } from '@/components/auth/ForgotPasswordFlow';
import * as adminApi from '@/lib/adminApi';

export function AdminForgotPasswordPage() {
  return (
    <ForgotPasswordFlow
      title="Reset your password"
      loginPath="/admin/login"
      onRequestCode={adminApi.staffForgotPassword}
      onReset={adminApi.staffResetPassword}
    />
  );
}
