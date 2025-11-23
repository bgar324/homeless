'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Card } from '@/app/components/Card';
import { Button } from '@/app/components/Button';
import Link from 'next/link';

export default function OrgLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - in production would validate credentials
    router.push('/org/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-purple-100 p-4 rounded-2xl">
              <Building2 className="w-10 h-10 text-purple-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">NeighborNet</h1>
          <p className="text-neutral-600">Organization Portal</p>
        </div>

        {/* Login Card */}
        <Card className="mb-6">
          <h2 className="text-xl font-bold text-neutral-900 mb-4">Sign In</h2>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="organization@example.com"
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                required
              />
            </div>

            <Button type="submit" variant="primary" fullWidth size="lg">
              Sign In
            </Button>
          </form>

          <div className="mt-4 text-center">
            <Link href="/org/verify" className="text-sm text-purple-600 hover:text-purple-700 underline">
              New organization? Get verified →
            </Link>
          </div>
        </Card>

        {/* Demo Notice */}
        <Card className="bg-blue-50 border-blue-200">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm text-blue-900 font-medium mb-1">Demo Mode</p>
              <p className="text-sm text-blue-700">
                Use any email and password to access the demo dashboard.
              </p>
            </div>
          </div>
        </Card>

        {/* Back to home */}
        <div className="mt-6 text-center">
          <Link href="/" className="text-sm text-neutral-600 hover:text-neutral-900 underline">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
