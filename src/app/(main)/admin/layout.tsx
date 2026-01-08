import { AdminSidebar } from '@/components/layout/AdminSidebar';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {

  return (
    <div className="flex w-full  bg-zinc-50/50 dark:bg-zinc-950 items-start p-10 gap-10 relative">
      <AdminSidebar />
      
      <div className="flex-1 flex flex-col ">
        {children}
      </div>
    </div>
  );
}
