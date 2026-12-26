'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useQuery } from '@tanstack/react-query';
import {
  Award,
  Briefcase,
  CalendarDays,
  ExternalLink,
  FlaskConical,
  FolderKanban,
  Home,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Newspaper,
  Quote,
  Settings,
  Users,
  Wrench,
} from 'lucide-react';

import { useAuth } from '@/hooks/api';
import { contactApi } from '@/lib/api';

const navGroups = [
  {
    title: 'Overview',
    items: [
      { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
      { href: '/admin/messages', label: 'Messages', icon: Mail },
    ],
  },
  {
    title: 'Website content',
    items: [
      { href: '/admin/homepage', label: 'Homepage', icon: Home },
      { href: '/admin/services', label: 'Services', icon: Wrench },
      { href: '/admin/projects', label: 'Projects', icon: FolderKanban },
      { href: '/admin/research', label: 'Research', icon: FlaskConical },
      { href: '/admin/blogs', label: 'Blog Posts', icon: Newspaper },
      { href: '/admin/events', label: 'Events', icon: CalendarDays },
      { href: '/admin/testimonial', label: 'Testimonials', icon: Quote },
      { href: '/admin/credentials', label: 'Credentials', icon: Award },
    ],
  },
  {
    title: 'People',
    items: [
      { href: '/admin/team', label: 'Team', icon: Users },
      { href: '/admin/careers', label: 'Careers', icon: Briefcase },
    ],
  },
  {
    title: 'System',
    items: [{ href: '/admin/settings', label: 'Settings', icon: Settings }],
  },
];

const isActivePath = (pathname: string, href: string) =>
  pathname === href || (href !== '/admin' && pathname.startsWith(`${href}/`));

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, isLoading, user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Skip auth check for login page
  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    if (!isLoading && !isAuthenticated && !isLoginPage) {
      router.push('/admin/login');
    }
  }, [isAuthenticated, isLoading, isLoginPage, router]);

  const { data: newMessages = 0 } = useQuery({
    queryKey: ['contact', 'new-count'],
    queryFn: async () => (await contactApi.getAll({ status: 'new', limit: 1 })).pagination.total,
    enabled: isAuthenticated && !isLoginPage,
  });

  // Login page - render without layout
  if (isLoginPage) {
    return <div className="admin-theme">{children}</div>;
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="admin-theme min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-neutral-900 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-neutral-500 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  // Not authenticated
  if (!isAuthenticated) {
    return null;
  }

  const handleLogout = () => {
    logout();
    router.push('/admin/login');
  };

  const currentPage = navGroups
    .flatMap((group) => group.items)
    .find((item) => isActivePath(pathname, item.href));

  return (
    <div className="admin-theme min-h-screen bg-neutral-50 text-neutral-900">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-neutral-900 z-50 flex flex-col transform transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <Link href="/admin" className="shrink-0 m-4 mb-2 rounded-lg bg-white p-2 flex justify-center">
          <Image src="/remove-bg-logo.png" alt="Kalpabrikshya Engineering Solutions" width={814} height={306} className="h-14 w-auto" priority />
        </Link>

        <nav className="flex-1 min-h-0 overflow-y-auto px-3 py-3 space-y-5 [scrollbar-width:thin] [scrollbar-color:var(--color-neutral-700)_transparent]">
          {navGroups.map((group) => (
            <div key={group.title}>
              <p className="px-3 mb-1.5 text-xs font-medium text-neutral-400">{group.title}</p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = isActivePath(pathname, item.href);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-yellow-400 text-neutral-900'
                          : 'text-neutral-300 hover:bg-neutral-800 hover:text-white'
                      }`}
                    >
                      <Icon className="w-4.5 h-4.5 shrink-0" />
                      <span className="flex-1">{item.label}</span>
                      {item.href === '/admin/messages' && newMessages > 0 && (
                        <span
                          className={`min-w-5 px-1.5 py-0.5 rounded-full text-center text-xs font-semibold ${
                            isActive ? 'bg-neutral-900 text-white' : 'bg-yellow-400 text-neutral-900'
                          }`}
                        >
                          {newMessages}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="shrink-0 p-3 border-t border-neutral-800 flex items-center gap-3">
          <div className="w-9 h-9 shrink-0 bg-neutral-700 rounded-full flex items-center justify-center text-white text-sm font-medium">
            {user?.name?.charAt(0)?.toUpperCase() || 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.name || 'Admin'}</p>
            <p className="text-xs text-neutral-400 truncate">{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            title="Sign out"
            aria-label="Sign out"
            className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        <header className="h-16 bg-white border-b border-neutral-200 flex items-center gap-3 px-4 lg:px-8 sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
            className="lg:hidden p-2 -ml-2 text-neutral-600 hover:text-neutral-900"
          >
            <Menu className="w-6 h-6" />
          </button>
          <p className="flex-1 text-sm font-medium text-neutral-600">{currentPage?.label}</p>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-neutral-700 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors"
          >
            View site
            <ExternalLink className="w-4 h-4" />
          </Link>
        </header>

        <main className="p-4 lg:p-8 max-w-7xl mx-auto">{children}</main>
      </div>
    </div>
  );
}
