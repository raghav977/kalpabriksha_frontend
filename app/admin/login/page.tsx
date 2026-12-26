'use client';

import { useEffect, useState } from 'react';
import { isAxiosError } from 'axios';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/api';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const { login, isLoggingIn, isAuthenticated } = useAuth();
  const router = useRouter();

  // Covers both a fresh login and opening this page while already logged in
  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/admin');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }

    login(
      { email, password },
      
      {
        onError: (err: Error) => {
          const message = isAxiosError(err) ? err.response?.data?.error : undefined;
          setError(message || 'Could not sign in. Please try again.');
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-neutral-900 items-center justify-center p-12">
        <div className="max-w-md text-center">
          <div className="bg-white rounded-xl p-4 mb-8">
            <Image src="/remove-bg-logo.png" alt="Kalpabrikshya Engineering Solutions" width={814} height={306} className="w-full h-auto" priority />
          </div>
          <h1 className="text-3xl font-semibold text-white mb-4">
            Website administration
          </h1>
          <p className="text-neutral-400 leading-relaxed">
            Manage projects, research, team, events and messages for connectkes.com.
          </p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <Image src="/remove-bg-logo.png" alt="Kalpabrikshya Engineering Solutions" width={814} height={306} className="h-20 w-auto mx-auto mb-4" priority />
            <h1 className="text-xl font-semibold text-neutral-900">Admin Dashboard</h1>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-neutral-900">Welcome back</h2>
            <p className="text-neutral-500 mt-1">Sign in to the admin dashboard</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent text-neutral-900 placeholder:text-neutral-400"
                placeholder="you@example.com"
                disabled={isLoggingIn}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-neutral-700 mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent text-neutral-900 placeholder:text-neutral-400"
                placeholder="••••••••"
                disabled={isLoggingIn}
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-yellow-400 text-neutral-900 py-3 rounded-lg font-medium hover:bg-yellow-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoggingIn ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing in...
                </span>
              ) : (
                'Sign in'
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-neutral-400">
            Contact administrator for access
          </p>
        </div>
      </div>
    </div>
  );
}
