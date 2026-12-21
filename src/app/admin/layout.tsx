"use client";

import React, { useEffect, useState } from "react";
import AdminNav from "./AdminNav";
import { useRouter } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/auth/check");
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated) {
            setAuthorized(true);
            return;
          }
        }
      } catch (e) {
        // Fallback for static hosting
      }

      // Check client-side storage fallback
      if (typeof window !== "undefined") {
        const localSession = localStorage.getItem("scriptus_admin_token");
        if (localSession) {
          setAuthorized(true);
          return;
        }
      }

      router.push("/login");
    };

    checkAuth();
  }, [router]);

  if (authorized === null) {
    return (
      <div className="min-h-screen bg-[#050914] flex items-center justify-center text-slate-400 text-xs font-mono">
        Verifying Scriptus Admin Session...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050914] text-slate-100 flex flex-col md:flex-row">
      {/* Admin Shell Navigation */}
      <AdminNav />

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
