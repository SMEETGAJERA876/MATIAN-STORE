"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

export default function AdminLoginPage() {
  const { login, resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      const success = await login(email.trim(), password, "ADMIN");
      if (success) {
        toast.success("Welcome to Admin Dashboard!");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!email.trim()) {
      toast.error("Enter your admin email address first.");
      return;
    }
    await resetPassword(email);
  };

  const inputClass =
    "w-full rounded-lg border border-[#d9ddd9] bg-white px-3.5 py-3 text-sm text-[#202820] outline-none transition placeholder:text-[#929991] focus:border-[#0645B5] focus:ring-2 focus:ring-[#0645B5]/10";

  return (
    <div className="min-h-screen bg-[#0F172A] px-4 py-5 sm:px-6 sm:py-8">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between mb-8">
        <Link href="/" aria-label="MATRIN home" className="inline-flex items-center">
          <Image
            src="/images/matrin-logo-sticker.png"
            alt="MATRIN"
            width={180}
            height={48}
            className="h-9 w-auto object-contain"
          />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to shop</span>
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-6xl items-center justify-center py-6 sm:py-10">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Admin Access
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
              Admin Dashboard
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Sign in with your admin credentials to access the dashboard.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 backdrop-blur-sm">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="admin-email" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail size={17} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="admin@matrin.in"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-3">
                  <label htmlFor="admin-password" className="text-sm font-medium text-slate-300">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={handlePasswordReset}
                    className="text-xs font-semibold text-blue-400 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <LockKeyhole size={17} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className={`${inputClass} pl-10 pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 w-full rounded-lg bg-[#0645B5] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#043694] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Signing in…" : "Sign in to Admin"}
              </button>
            </form>

            <p className="mt-6 text-center text-xs leading-5 text-slate-500">
              Only authorized admin emails can access the dashboard.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}