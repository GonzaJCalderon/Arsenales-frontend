import type { ReactNode } from 'react';
import ArsenalesSidebar from '@/components/ArsenalesSidebar';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <ArsenalesSidebar />
      <main className="flex-1 p-6">
        {children}
      </main>
    </div>
  );
}