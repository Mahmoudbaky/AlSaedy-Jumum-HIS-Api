import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, Copy } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAdminAuth } from '@/context/AdminAuthContext';
import * as adminApi from '@/lib/adminApi';
import type { CreateBusinessResult } from '@/lib/types';

const createBusinessSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Enter a valid email address'),
  contactName: z.string().optional(),
});
type CreateBusinessValues = z.infer<typeof createBusinessSchema>;

interface CreateBusinessDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: () => void;
}

export function CreateBusinessDialog({ open, onOpenChange, onCreated }: CreateBusinessDialogProps) {
  const { authFetch } = useAdminAuth();
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<CreateBusinessResult | null>(null);
  const [copied, setCopied] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateBusinessValues>({ resolver: zodResolver(createBusinessSchema) });

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      reset();
      setServerError(null);
      if (result) {
        onCreated();
      }
      setResult(null);
    }
    onOpenChange(nextOpen);
  };

  const onSubmit = async (values: CreateBusinessValues) => {
    setServerError(null);
    try {
      const created = await authFetch((token) => adminApi.createBusiness(token, values));
      setResult(created);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Failed to create business');
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result.tempPassword);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        {!result ? (
          <>
            <DialogHeader>
              <DialogTitle>New business</DialogTitle>
              <DialogDescription>Creates a business account with a temporary password.</DialogDescription>
            </DialogHeader>
            <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="name">Business name</Label>
                <Input id="name" {...register('name')} />
                {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" {...register('email')} />
                {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="contactName">Contact name (optional)</Label>
                <Input id="contactName" {...register('contactName')} />
              </div>
              {serverError && <p className="text-sm text-destructive">{serverError}</p>}
              <DialogFooter>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Creating…' : 'Create business'}
                </Button>
              </DialogFooter>
            </form>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Business created</DialogTitle>
              <DialogDescription>
                Share this temporary password with {result.business.name} securely — it won&apos;t be shown
                again.
              </DialogDescription>
            </DialogHeader>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-muted px-3 py-2">
              <code className="flex-1 overflow-x-auto font-mono text-[12.5px] whitespace-nowrap">
                {result.tempPassword}
              </code>
              <Button type="button" variant="ghost" size="icon-sm" onClick={() => void handleCopy()}>
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              </Button>
            </div>
            <Alert variant="destructive">
              <AlertTitle>This is shown only once</AlertTitle>
              <AlertDescription>The business should change it after their first login.</AlertDescription>
            </Alert>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button">Done</Button>
              </DialogClose>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
