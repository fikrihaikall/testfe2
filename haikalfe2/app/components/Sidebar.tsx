'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export function Sidebar() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/');
  };

  return (
    <div className="w-64 bg-gray-800 text-white">
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-xl font-bold">Dashboard</h1>
      </div>
      <nav className="p-4">
        <ul className="space-y-2">
          <li>
            <Link
              href="/dashboard"
              className="block px-4 py-2 rounded hover:bg-gray-700"
            >
              Overview
            </Link>
          </li>
           <li>
            <Link
              href="/dashboard/summary"
              className="block px-4 py-2 rounded hover:bg-gray-700"
            >
              Summary
            </Link>
          </li>
          <li>
            <Link
              href="/dashboard/profile"
              className="block px-4 py-2 rounded hover:bg-gray-700"
            >
              Profile
            </Link>
          </li>
          <li>
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 rounded hover:bg-gray-700"
            >
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}