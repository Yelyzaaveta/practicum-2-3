"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      router.push("/auth/login");
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/");
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-gray-600 hover:text-gray-900"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Welcome, {user.username}!
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/dashboard/content" className="bg-white p-6 rounded-lg shadow hover:shadow-lg cursor-pointer">
            <h3 className="text-lg font-semibold mb-2">📄 Content Management</h3>
            <p className="text-gray-600">Manage your content</p>
          </Link>

          <Link href="/dashboard/files" className="bg-white p-6 rounded-lg shadow hover:shadow-lg cursor-pointer">
            <h3 className="text-lg font-semibold mb-2">📁 File Upload</h3>
            <p className="text-gray-600">Upload files</p>
          </Link>

          <Link href="/dashboard/profile" className="bg-white p-6 rounded-lg shadow hover:shadow-lg cursor-pointer">
            <h3 className="text-lg font-semibold mb-2">👤 Profile</h3>
            <p className="text-gray-600">Manage your profile</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
