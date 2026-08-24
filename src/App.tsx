import { RouterProvider } from 'react-router-dom';
import { ThemeProvider } from 'next-themes';
import { router } from './router';
import { Toaster } from '@/components/ui/sonner';
import { BusinessAuthProvider } from '@/context/BusinessAuthContext';
import { AdminAuthProvider } from '@/context/AdminAuthContext';

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <BusinessAuthProvider>
        <AdminAuthProvider>
          <RouterProvider router={router} />
          <Toaster />
        </AdminAuthProvider>
      </BusinessAuthProvider>
    </ThemeProvider>
  );
}

export default App;
