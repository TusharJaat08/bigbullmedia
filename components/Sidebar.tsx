'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, Inbox, Settings, Zap, TrendingUp, Calendar, Briefcase, Sprout } from 'lucide-react';

const nav = [
  { name: 'Dashboard', href: '/', icon: BarChart3 },
  { name: 'Lead Radar', href: '/leads', icon: Zap, badge: 'CORE' },
  { name: 'Publish', href: '/publish', icon: Calendar },
  { name: 'Inbox', href: '/inbox', icon: Inbox },
  { name: 'Reports', href: '/reports', icon: TrendingUp },
  { name: 'Competitor', href: '/competitor', icon: Briefcase },
  { name: 'Morning Brief', href: '/morning-brief', icon: Briefcase },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 bg-white border-r border-border flex flex-col">
      <div className="p-6 flex items-center gap-2">
        <Sprout className="w-6 h-6 text-primary" />
        <span className="text-lg font-bold text-text-primary">BigBull</span>
        <span className="text-xs text-text-tertiary">MEDIA</span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {nav.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors relative ${
                isActive
                  ? 'text-primary bg-primary/10'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" />}
              <Icon className="w-5 h-5" />
              <span>{item.name}</span>
              {item.badge && (
                <span className="ml-auto text-xs bg-primary text-white px-2 py-0.5 rounded">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 bg-gradient-to-r from-primary/20 to-primary/10 rounded-lg p-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white font-bold text-sm">
            TC
          </div>
          <div>
            <p className="text-xs font-semibold text-text-primary">Tushar</p>
            <p className="text-xs text-text-tertiary">BigBull Media</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
