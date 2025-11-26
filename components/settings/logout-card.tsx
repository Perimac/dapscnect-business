'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/auth-store';

export function LogoutCard() {
  const router = useRouter();
  const clearSession = useAuthStore((state) => state.clearSession);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = () => {
    setIsLoggingOut(true);
    clearSession();
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem('dapscnect_token');
      window.localStorage.removeItem('dapscnect_user');
    }
    router.push('/login');
  };

  return (
    <Card>
      <CardHeader className="flex items-center justify-between gap-4">
        <div>
          <CardTitle>Sign out</CardTitle>
          <CardDescription>End your current session on this device.</CardDescription>
        </div>
        <LogOut className="h-5 w-5 text-slate-400" />
      </CardHeader>
      <CardContent>
        <Button variant="destructive" onClick={handleLogout} disabled={isLoggingOut} className="w-full">
          {isLoggingOut ? 'Signing out…' : 'Logout'}
        </Button>
      </CardContent>
    </Card>
  );
}
