import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface OtpFormProps {
  email: string;
  onVerify: (code: string) => Promise<void>;
  onResend: (email: string) => Promise<void>;
  onBack: () => void;
}

// Shared step-2 OTP form used by both the business portal and admin login pages.
export function OtpForm({ email, onVerify, onResend, onBack }: OtpFormProps) {
  const [code, setCode] = useState('');
  const [serverError, setServerError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(code)) {
      setServerError('Enter the 6-digit code');
      return;
    }
    setServerError(null);
    setInfo(null);
    setIsSubmitting(true);
    try {
      await onVerify(code);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Verification failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    setServerError(null);
    setInfo(null);
    try {
      await onResend(email);
      setInfo('A new code has been sent.');
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Could not resend code');
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <p className="text-sm text-text-muted">
        We emailed a 6-digit code to <span className="font-medium">{email}</span>. Enter it below to
        finish signing in.
      </p>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="code">Verification code</Label>
        <Input
          id="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          placeholder="000000"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
          className="text-center font-mono text-lg tracking-[0.4em]"
        />
      </div>
      {serverError && <p className="text-sm text-destructive">{serverError}</p>}
      {info && <p className="text-sm text-primary">{info}</p>}
      <Button type="submit" disabled={isSubmitting} className="mt-2">
        {isSubmitting ? 'Verifying…' : 'Verify & sign in'}
      </Button>
      <div className="flex items-center justify-between text-xs">
        <button type="button" className="text-text-faint hover:text-foreground" onClick={onBack}>
          ← Back
        </button>
        <button type="button" className="font-medium text-primary hover:underline" onClick={handleResend}>
          Resend code
        </button>
      </div>
    </form>
  );
}
