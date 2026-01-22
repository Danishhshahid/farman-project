'use client';

import { LogOut, Layout } from 'lucide-react';
import { Button } from '../ui/Button';
import { signOut } from '@/lib/auth/session';
import Link from 'next/link';

export function Header() {
  const handleLogout = async () => {
    await signOut();
  };

  return (
    <header className="border-b border-white/5 bg-transparent backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/dashboard" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center group-hover:bg-cyan-400 transition-colors">
              <Layout className="w-5 h-5 text-black" />
            </div>
            <span className="text-xl font-bold text-shining-white">
              Vertex
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-400 hover:text-white"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
