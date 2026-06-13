'use client';

import { usePathname } from 'next/navigation';
import { Search, Bell } from 'lucide-react';

const titles: Record<string, string> = {
  '/': 'Dashboard',
  '/leads': 'Lead Radar',
  '/publish': 'Content Calendar',
  '/inbox': 'Inbox',
  '/reports': 'Reports',
  '/competitor': 'Competitor Intelligence',
  '/morning-brief': 'Morning Brief',
  '/settings': 'Settings',
};

export default function Header() {
  const pathname = usePathname();
  const title = titles[pathname] || 'Dashboard';

  return (
    <header className="sticky top-0 bg-white border-b border-border px-6 py-3 flex items-center justify-between h-14 z-10">
      <h1 className="text-xl font-semibold text-text-primary">{title}</h1>

      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-9 pr-4 py-2 bg-bg-app border border-border rounded-lg text-sm focus:outline-none focus:border-border-hover"
          />
        </div>

        <button className="relative p-2 hover:bg-bg-app rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-text-secondary" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
        </button>

        <button className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white font-bold text-sm">
          TC
        </button>
      </div>
    </header>
  );
}
