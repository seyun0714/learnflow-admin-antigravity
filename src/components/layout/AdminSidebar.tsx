'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, BookOpenCheck, UserX, MessageSquareWarning } from 'lucide-react';
import { cn } from '@/shared/utils';

export function AdminSidebar() {
  const pathname = usePathname();

  const menuItems = [
    {
      title: '대시보드',
      icon: LayoutDashboard,
      href: '/admin',
      active: false,
      onClick: (e: React.MouseEvent) => {
        e.preventDefault();
        alert('서비스 준비 중입니다');
      }
    },
    {
      title: '강의 검토',
      icon: BookOpenCheck,
      href: '/admin/audit',
      active: pathname === '/admin/audit' || pathname?.startsWith('/admin/audit'),
    },
    {
      title: '탈퇴 유저 관리',
      icon: UserX,
      href: '/admin/users',
      active: false,
      onClick: (e: React.MouseEvent) => {
        e.preventDefault();
        alert('서비스 준비 중입니다');
      }
    },
    {
      title: '악성 리뷰 관리',
      icon: MessageSquareWarning,
      href: '/admin/reviews',
      active: false,
      onClick: (e: React.MouseEvent) => {
        e.preventDefault();
        alert('서비스 준비 중입니다');
      }
    },
  ];

  return (
    <div className="flex flex-col w-64 bg-zinc-50 dark:bg-zinc-900 border-r border-zinc-200 rounded-lg dark:border-zinc-800 sticky top-26 h-fit">
      <div className="p-6">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">
          Admin
        </h2>
      </div>
      
      <nav className="flex-1 px-4 space-y-2 pb-4">
        {menuItems.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            onClick={item.onClick}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200",
              item.active 
                ? "bg-primary/10 text-primary hover:bg-primary/15" 
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-primary dark:hover:text-primary"
            )}
          >
            <item.icon className={cn("w-5 h-5", item.active && "text-primary")} />
            {item.title}
          </Link>
        ))}
      </nav>

    </div>
  );
}
