'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, BarChart3, Settings } from 'lucide-react';
import logo from '../../../public/logo.png';

const menuItems = [
  {
    name: 'Dashboard',
    icon: LayoutDashboard,
    href: '/dashboard',
  },
  {
    name: 'Documents',
    icon: FileText,
    href: '/documents',
  },
  {
    name: 'Analytics',
    icon: BarChart3,
    href: '/analytics',
  },
  {
    name: 'Settings',
    icon: Settings,
    href: '/settings',
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-[260px] h-screen bg-[var(--foreground)] border-r border-gray-200 p-6 flex flex-col">
      <div className="mb-10">
        <Image
          src={logo}
          alt="Logo"
          style={{ width: '40%', height: 'auto', filter: 'brightness(0)' }}
        />
      </div>

      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + '/');

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center text-[13px] gap-2 px-2 py-1 rounded-md text-[var] hover:bg-[var(--primary)] hover:text-white ${isActive ? 'bg-[var(--primary)] text-white' : ''} transition-all`}
            >
              <Icon size={14} />
              <p className="font-medium">{item.name}</p>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto">
        <div className="rounded-2xl bg-blue-50 p-4">
          <p className="text-sm text-blue-900 font-medium heading-serif">
            AI Workspace
          </p>

          <p className="text-xs text-blue-700 mt-1">
            Upload PDFs and generate summaries instantly.
          </p>
        </div>
      </div>
    </aside>
  );
}
