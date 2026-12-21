"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Shield, KeyRound, Mail, ArrowRight, ArrowLeft, AlertCircle } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("Scriptus.gcet@gmail.com");
  const [password, setPassword] = useState("scriptus2026");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let success = false;

      // 1. Try server API login
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        if (res.ok) {
          const data = await res.json();
          if (data.success) {
            success = true;
          }
        }
      } catch (err) {
        // Fallback to client-side auth for static deployments
      }

      // 2. Client-side validation fallback
      const normalizedEmail = email.trim().toLowerCase();
      const validEmails = [
        "scriptus.gcet@gmail.com",
        "admin@scriptus.org",
      ];

      if (!success) {
        if (validEmails.includes(normalizedEmail) && password === "scriptus2026") {
          success = true;
        }
      }

      if (success) {
        if (typeof window !== "undefined") {
          localStorage.setItem("scriptus_admin_token", `${email}:${Date.now()}`);
          localStorage.setItem("scriptus_admin_email", email);
        }
        router.push("/admin");
        router.refresh();
      } else {
        throw new Error("Invalid admin email or password");
      }
    } catch (err: any) {
      setError(err.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050914] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center text-xs font-medium text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            <span>Return to Public Website</span>
          </Link>
        </div>

        {/* Card */}
        <div className="bg-[#091124]/90 border-2 border-[#D4AF37]/30 rounded-3xl p-8 backdrop-blur-xl shadow-navy">
          <div className="text-center mb-8">
            <div className="relative w-16 h-16 mx-auto rounded-full overflow-hidden border border-[#D4AF37]/50 p-1 bg-[#060B18] shadow-gold mb-4">
              <Image
                src="/logo.jpg"
                alt="Scriptus Logo"
                width={64}
                height={64}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <h1 className="font-serif text-2xl font-bold text-white tracking-wide">
              Club Admin Portal
            </h1>
            <p className="text-xs text-[#D4AF37] mt-1 uppercase tracking-widest font-semibold">
              Scriptus Student PR Club
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-200 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Scriptus.gcet@gmail.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-bold text-[#060B18] bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#D4AF37] hover:from-[#F3DC8C] hover:to-[#D4AF37] shadow-gold transition-all duration-200 disabled:opacity-50 flex items-center justify-center space-x-2 mt-2"
            >
              <span>{loading ? "Verifying Credentials..." : "Authenticate & Access"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Credential Hint for convenience */}
          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <span className="text-[11px] text-slate-500 block mb-1">
              Scriptus Club Webmaster Access:
            </span>
            <div className="inline-block bg-white/[0.03] border border-white/10 rounded-lg px-3 py-1.5 text-[11px] font-mono text-[#F3DC8C]">
              Scriptus.gcet@gmail.com / scriptus2026
            </div>
            <p className="text-[10px] text-slate-500 mt-3">
              Internal student club dashboard. Not affiliated with university student login.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
