"use client";

import Link from "next/link";

export function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 flex justify-between items-center px-8 py-4 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold text-blue-900 cursor-pointer">HealthAssist</h1>
      </div>
      <div className="hidden md:flex space-x-8 text-gray-700 font-medium">
        <Link href="/dashboard" className="hover:text-blue-800 cursor-pointer">
          Dashboard
        </Link>
        <Link href="/upload" className="hover:text-blue-800 cursor-pointer">
          Upload Records
        </Link>
        <Link href="/assistant" className="hover:text-blue-800 cursor-pointer">
          Health Assistant
        </Link>
        <Link href="/doctors" className="hover:text-blue-800 cursor-pointer">
          Find Doctors
        </Link>
        <Link href="/profile" className="hover:text-blue-800 cursor-pointer">
          Profile
        </Link>
        

      </div>
    </nav>
  );
}
