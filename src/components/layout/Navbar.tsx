'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, ChevronDown, Plus, Search, Users,UserPlus } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import { authService } from '@/lib/auth0';

const titleMap: Record<string, string> = {
  dashboard: 'Dashboard',
  posts: 'Posts',
  categories: 'Categories',
  menus: 'Menus',
  users: 'Users',
  settings: 'Settings',
};

export default function Navbar() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);
  const current = segments[segments.length - 1] || 'dashboard';
  const pageTitle = titleMap[current] || 'Overview';
  const [membersOpen, setMembersOpen] = useState(false);
  const membersRef = useRef<HTMLDivElement>(null);

  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviting, setInviting] = useState(false);
  const [inviteError, setInviteError] = useState('');

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        membersRef.current &&
        !membersRef.current.contains(event.target as Node)
      ) {
        setMembersOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
    document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleInviteMember = async () => {
    if (!inviteEmail.trim()) {
      setInviteError('Email is required');
      return;
    }

    try {
      setInviting(true);
      setInviteError('');
      
      await authService.invite(inviteEmail);

      alert('Invitation sent successfully');
      setMembersOpen(false);
      setInviteEmail('');
      setInviteModalOpen(false);
      setInviteError('');
    } catch (error) {
      setInviteError(
        error instanceof Error
        ? error.message
        : 'Failed to send invitation'
      );
    } finally {
      setInviting(false);
    }
  };

  return (
    <>
    <header className="sticky top-0 z-10 border-b border-neutral-700 bg-neutral-900 text-slate-100">
  <div className="flex items-center justify-between px-6 py-2">
    <div>
      <h2 className="text-xl font-semibold text-slate-500">
        CMS Admin
      </h2>
    </div>

    <div className="flex items-center gap-3">
      <label className="hidden items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-slate-500 md:flex">
        <Search className="h-4 w-4 text-slate-500" />
        <input
          type="text"
          placeholder="Search"
          className="w-32 border-none bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
        />
      </label>
      <div className="relative" ref={membersRef}>
  <button
    onClick={() => setMembersOpen(!membersOpen)}
    className="relative flex items-center justify-center rounded-lg p-2 transition hover:bg-slate-800"
  >
    <Users className="h-5 w-5 text-slate-400" />

    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] text-black font-semibold">
      1
    </span>
  </button>

    {membersOpen && (
      <div className="absolute right-0 mt-2 w-72 overflow-hidden rounded-xl border border-neutral-700 bg-neutral-900 shadow-2xl">
        <div className="border-b border-neutral-800 p-4">
          <p className="text-sm font-medium text-slate-200">
            No one else is here
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Invite people to the project to see their online
            status.
          </p>
        </div>

        <button
          onClick={() => {
            setMembersOpen(false);
            setInviteModalOpen(true);
          }}
          className="flex w-full items-center gap-2 px-4 py-3 text-sm text-slate-300 transition hover:bg-neutral-800"
        >
          <UserPlus className="h-4 w-4" />
          Invite members
        </button>
      </div>
    )}
  </div>

      <Link
        href="/settings"
        className="flex items-center gap-2 rounded-lg  px-3 py-2 transition hover:bg-slate-800"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-sm font-semibold text-white">
          A
        </div>
        {/* <div className="hidden text-left md:block">
          <p className="text-sm font-medium text-slate-500">
            Admin
          </p>
        </div> */}
        <ChevronDown className="h-4 w-4 text-slate-400" />
      </Link>
    </div>
  </div>
</header>
  {inviteModalOpen && (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-xl border border-neutral-700 bg-neutral-900 shadow-2xl">
        <div className="border-b border-neutral-800 px-6 py-4">
          <h3 className="text-lg font-semibold text-white">
            Invite Member
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Invite a new user to collaborate in the CMS.
          </p>
        </div>

        <div className="p-6">
          <label className="mb-2 block text-sm text-slate-300">
            Email address
          </label>

          <input
            type="email"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="john@example.com"
            className="w-full rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-3 text-white outline-none transition focus:border-indigo-500"
          />

          {inviteError && (
            <p className="mt-2 text-sm text-red-400">
              {inviteError}
            </p>
          )}
        </div>

        <div className="flex justify-end gap-3 border-t border-neutral-800 px-6 py-4">
          <button
            onClick={() => {
              setInviteModalOpen(false);
              setInviteEmail('');
              setInviteError('');
            }}
            className="rounded-lg border border-neutral-700 px-4 py-2 text-sm text-slate-300 transition hover:bg-neutral-800"
          >
            Cancel
          </button>

          <button
            onClick={handleInviteMember}
            disabled={inviting}
            className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {inviting ? 'Sending...' : 'Send Invitation'}
          </button>
        </div>
      </div>
    </div>
  )}
  </>
  );
}