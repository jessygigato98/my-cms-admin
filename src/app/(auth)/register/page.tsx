'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FcGoogle } from 'react-icons/fc';

import { authService } from '@/lib/auth0';

export default function SignUp() {
  const router = useRouter();

  const [invitationId, setInvitationId] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      setLoading(true);
      await authService.register(
        invitationId,
        email,
        password,
        displayName
      );

      router.push('/login');
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Registration failed'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-10 overflow-y-auto">
      <div className="w-full max-w-[380px]">
        <div className="bg-neutral-900 border border-neutral-700 rounded-xl shadow-xl">
          {/* Header */}
          <div className="py-4">
            <div className="flex items-center justify-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-slate-300 to-slate-900">
                <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-white">
                  C
                </div>
              </div>

              <span className="text-slate-200 font-semibold">
                CMS Admin
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <h2 className="mb-4 text-center text-sm font-semibold text-slate-300">
              Create your account
            </h2>
            {error && (
              <div className="mb-4 rounded-lg border border-red-800 bg-red-950 p-3 text-sm text-red-300">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Invitation ID
                </label>

                <input
                  type="text"
                  value={invitationId}
                  onChange={(e) => setInvitationId(e.target.value)}
                  placeholder="Enter your invitation ID"
                  className="w-full rounded-lg border border-slate-700 bg-neutral-900 px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Display Name
                </label>

                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Choose a display name"
                  className="w-full rounded-lg border border-slate-700 bg-neutral-900 px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-slate-700 bg-neutral-900 px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Password
                </label>

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full rounded-lg border border-slate-700 bg-neutral-900 px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Confirm Password
                </label>

                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full rounded-lg border border-slate-700 bg-neutral-900 px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-md bg-slate-800 py-2 font-medium text-white transition hover:bg-indigo-500"
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>

            <div className="mt-4 text-center text-sm text-slate-400">
              Already have an account?{" "}
             
                
              <Link 
                href=" /login"
                className="text-indigo-400 hover:text-indigo-300"
              > 
                Log in
              </Link>
            </div>

            <div className="my-4 flex items-center">
              <div className="flex-1 border-t border-slate-700"></div>

              <span className="px-3 text-xs uppercase text-slate-500">
                or
              </span>

              <div className="flex-1 border-t border-slate-700"></div>
            </div>

            <button className="flex w-full items-center justify-center gap-3 rounded-lg border border-indigo-700 bg-[#1a2147] py-3 text-white transition hover:bg-[#212b5f]">
              <FcGoogle size={22} />
              Continue with Google
            </button>
          </div>

          {/* Footer */}
          <div className="mt-2 border-t border-neutral-800 py-3 text-center text-xs text-slate-600">
            © 2026 NTSprint. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
}