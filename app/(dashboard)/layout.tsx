import { Sidebar } from '@/components/layout/sidebar';
import { Topbar } from '@/components/layout/topbar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <main className="px-4 py-8 lg:px-10">
          <div className="mx-auto max-w-6xl space-y-8 pb-24">{children}</div>
        </main>
      </div>
    </div>
  );
}
