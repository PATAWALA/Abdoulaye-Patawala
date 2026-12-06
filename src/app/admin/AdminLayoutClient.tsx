'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { createClientComponent } from '@/lib/supabase/client';
import Sidebar from '@/components/admin/Sidebar';
import { Loading } from '@/components/admin/ui';

const AdminLayoutClient: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<boolean | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClientComponent();
  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user && !isLoginPage) {
        router.push('/admin/login');
      } else {
        setUser(!!user);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  if (isLoginPage) return <>{children}</>;

  if (user === null) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <Loading />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-paper">
      <Sidebar />
      <main className="px-4 py-8 md:px-8 md:py-10 lg:ml-60">
        <div className="max-w-[1000px]">{children}</div>
      </main>
    </div>
  );
};

export default AdminLayoutClient;
