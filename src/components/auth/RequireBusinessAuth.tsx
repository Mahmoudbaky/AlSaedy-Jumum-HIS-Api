import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useBusinessAuth } from '@/context/BusinessAuthContext';

export function RequireBusinessAuth({ children }: { children: ReactNode }) {
  const { business } = useBusinessAuth();

  if (!business) {
    return <Navigate to="/portal/login" replace />;
  }

  return <>{children}</>;
}
