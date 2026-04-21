"use client";

import Link from "next/link";
import { logoutAction } from "@/data/actions/auth-actions";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <form action={logoutAction}>
            <button className="text-gray-600 hover:text-gray-900 font-medium">
              Logout
            </button>
          </form>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Welcome to your dashboard!
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="#" className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">📄 Content Management</h3>
            <p className="text-gray-600">Manage your content</p>
          </Link>

          <Link href="#" className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">📁 File Upload</h3>
            <p className="text-gray-600">Upload files</p>
          </Link>

          <Link href="#" className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">👤 Profile</h3>
            <p className="text-gray-600">Manage your profile</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
