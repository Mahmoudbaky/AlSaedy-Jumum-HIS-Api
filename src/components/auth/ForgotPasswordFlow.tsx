import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import { Logo } from '@/components/shared/Logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const emailSchema = z.object({
  email: z.string().email('Enter a valid email address'),
});
type EmailFormValues = z.infer<typeof emailSchema>;

const resetSchema = z
  .object({
    code: z.string().regex(/^\d{6}$/, 'Enter the 6-digit code'),
    newPassword: z
      .string()
      .min(8, 'Must be at least 8 characters')
      .regex(/[A-Z]/, 'Must contain an uppercase letter')
      .regex(/[a-z]/, 'Must contain a lowercase letter')
      .regex(/[0-9]/, 'Must contain a number'),
    confirmPassword: z.string().min(1, 'Confirm your new password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });
type ResetFormValues = z.infer<typeof resetSchema>;

interface ForgotPasswordFlowProps {
  title: string;
  loginPath: string;
  onRequestCode: (email: string) => Promise<unknown>;
  onReset: (data: {
    email: string;
    code: string;
    newPassword: string;
    confirmPassword: string;
  }) => Promise<unknown>;
}

// Shared three-step reset flow (enter email → enter code + new password → done),
// used by both the business portal and the admin login.
export function ForgotPasswordFlow({
  title,
  loginPath,
  onRequestCode,
  onReset,
}: ForgotPasswordFlowProps) {
  const [email, setEmail] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const emailForm = useForm<EmailFormValues>({ resolver: zodResolver(emailSchema) });
  const resetForm = useForm<ResetFormValues>({ resolver: zodResolver(resetSchema) });

  const submitEmail = async (values: EmailFormValues) => {
    setServerError(null);
    try {
      await onRequestCode(values.email);
      setEmail(values.email);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Could not send reset code');
    }
  };

  const submitReset = async (values: ResetFormValues) => {
    setServerError(null);
    try {
      await onReset({ email: email!, ...values });
      setDone(true);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Could not reset password');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted px-4 py-10">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <Logo />
          <CardTitle className="mt-4 text-xl">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          {done ? (
            <div className="flex flex-col gap-4">
              <Alert>
                <AlertTitle>Password changed</AlertTitle>
                <AlertDescription>
                  Your password has been reset. You can now sign in with your new password.
                </AlertDescription>
              </Alert>
              <Button asChild>
                <Link to={loginPath}>Back to sign in</Link>
              </Button>
            </div>
          ) : !email ? (
            // key: force a remount between steps so React doesn't reuse the DOM input
            // (and carry the typed email over into the reset-code field).
            <form
              key="email-step"
              className="flex flex-col gap-4"
              onSubmit={emailForm.handleSubmit(submitEmail)}
            >
              <p className="text-sm text-text-muted">
                Enter your account email and we&apos;ll send you a 6-digit code to reset your password.
              </p>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" autoComplete="email" {...emailForm.register('email')} />
                {emailForm.formState.errors.email && (
                  <p className="text-xs text-destructive">
                    {emailForm.formState.errors.email.message}
                  </p>
                )}
              </div>
              {serverError && <p className="text-sm text-destructive">{serverError}</p>}
              <Button type="submit" disabled={emailForm.formState.isSubmitting} className="mt-2">
                {emailForm.formState.isSubmitting ? 'Sending…' : 'Send reset code'}
              </Button>
              <p className="text-center text-xs text-text-faint">
                <Link to={loginPath} className="font-medium text-primary hover:underline">
                  Back to sign in
                </Link>
              </p>
            </form>
          ) : (
            <form
              key="reset-step"
              className="flex flex-col gap-4"
              onSubmit={resetForm.handleSubmit(submitReset)}
            >
              <p className="text-sm text-text-muted">
                If an account exists for <span className="font-medium">{email}</span>, we sent it a
                6-digit code. Enter it below with your new password.
              </p>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="code">Reset code</Label>
                <Input
                  id="code"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="000000"
                  className="text-center font-mono text-lg tracking-[0.4em]"
                  {...resetForm.register('code')}
                />
                {resetForm.formState.errors.code && (
                  <p className="text-xs text-destructive">{resetForm.formState.errors.code.message}</p>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="newPassword">New password</Label>
                <Input
                  id="newPassword"
                  type="password"
                  autoComplete="new-password"
                  {...resetForm.register('newPassword')}
                />
                {resetForm.formState.errors.newPassword && (
                  <p className="text-xs text-destructive">
                    {resetForm.formState.errors.newPassword.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="confirmPassword">Confirm new password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  {...resetForm.register('confirmPassword')}
                />
                {resetForm.formState.errors.confirmPassword && (
                  <p className="text-xs text-destructive">
                    {resetForm.formState.errors.confirmPassword.message}
                  </p>
                )}
              </div>
              {serverError && <p className="text-sm text-destructive">{serverError}</p>}
              <Button type="submit" disabled={resetForm.formState.isSubmitting} className="mt-2">
                {resetForm.formState.isSubmitting ? 'Resetting…' : 'Reset password'}
              </Button>
              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  className="text-text-faint hover:text-foreground"
                  onClick={() => setEmail(null)}
                >
                  ← Back
                </button>
                <button
                  type="button"
                  className="font-medium text-primary hover:underline"
                  onClick={() => void onRequestCode(email)}
                >
                  Resend code
                </button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
