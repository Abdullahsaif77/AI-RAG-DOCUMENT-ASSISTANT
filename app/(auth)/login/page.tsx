
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText,
  Eye,
  EyeOff,
  Loader2,
  ArrowRight,
  BookOpen,
  Sparkles,
} from "lucide-react";

import { useLoginMutation } from "../../../src/store/api/authApi";

export default function LoginPage() {
  const router = useRouter();

  const [login, { isLoading, error }] = useLoginMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("username", email);
    formData.append("password", password);

    try {
      const result = await login(formData).unwrap();

      if (result?.access_token) {
        localStorage.setItem("access_token", result.access_token);
      }

      router.replace("/");
      router.refresh();
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  const errorMessage =
    error && "data" in error
      ? (error.data as { detail?: string })?.detail
      : "Unable to log in. Please try again.";

  return (
    <main className="min-h-screen bg-white lg:grid lg:min-h-screen lg:grid-cols-2">

      {/* LEFT PANEL */}
      <section className="relative hidden min-h-screen flex-col overflow-hidden bg-[#EFF6FF] px-8 py-7 lg:flex xl:px-12 xl:py-8">

        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full border border-blue-200/60" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-[320px] w-[320px] rounded-full border border-blue-200/60" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-blue-200/30 blur-3xl" />

        {/* Brand */}
        <Link
          href="/"
          className="relative z-10 flex w-fit shrink-0 items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 text-white shadow-lg shadow-blue-500/20">
            <BookOpen size={21} />
          </div>

          <span className="text-xl font-bold tracking-tight text-slate-900">
            Papertrail
          </span>
        </Link>

        {/* Main content */}
        <div className="relative z-10 flex flex-1 flex-col justify-center py-6">
          <div className="flex w-full max-w-[540px] flex-col">

            

            <h1 className="max-w-[500px] text-3xl font-semibold leading-[1.12] tracking-[-0.05em] text-slate-900 xl:text-4xl">
              Welcome back to your
              <span className="text-blue-500"> knowledge space.</span>
            </h1>

            <p className="mt-3 max-w-[430px] text-sm leading-6 text-slate-600">
              Your documents, research, and AI-powered insights are waiting
              for you. Continue where you left off.
            </p>

            {/* Product illustration */}
            <div className="relative mt-5 rounded-3xl border border-blue-100 bg-white/75 p-4 shadow-xl shadow-blue-900/5 backdrop-blur-sm xl:p-5">

              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500 text-white">
                    <BookOpen size={16} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-800">
                      Papertrail workspace
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Your research, organized
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-medium text-green-700">
                  Workspace ready
                </span>
              </div>

              {/* Document cards */}
              <div className="grid grid-cols-2 gap-3">

                <div className="rounded-2xl border border-slate-200 bg-white p-3">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-500">
                    <FileText size={19} />
                  </div>

                  <p className="text-xs font-semibold text-slate-800">
                    Your documents
                  </p>

                  <p className="mt-1 text-[10px] text-slate-400">
                    Everything in one place
                  </p>

                  <div className="mt-4 space-y-2">
                    <div className="h-1.5 w-full rounded-full bg-slate-100" />
                    <div className="h-1.5 w-4/5 rounded-full bg-slate-100" />
                    <div className="h-1.5 w-3/5 rounded-full bg-slate-100" />
                  </div>
                </div>

                <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-3">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-blue-500 shadow-sm">
                    <Sparkles size={19} />
                  </div>

                  <p className="text-xs font-semibold text-slate-800">
                    AI insights
                  </p>

                  <p className="mt-1 text-[10px] text-slate-400">
                    Answers from your files
                  </p>

                  <div className="mt-4 space-y-2">
                    <div className="rounded-lg border border-blue-100 bg-white p-2">
                      <p className="text-[9px] font-semibold text-slate-700">
                        Ask anything
                      </p>
                      <p className="mt-1 text-[8px] text-slate-400">
                        Understand your content
                      </p>
                    </div>
                    <div className="rounded-lg border border-blue-100 bg-white p-2">
                      <p className="text-[9px] font-semibold text-slate-700">
                        Get answers
                      </p>
                      <p className="mt-1 text-[8px] text-slate-400">
                        Discover useful insights
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Answer preview */}
              <div className="mt-3 rounded-xl border border-slate-100 bg-white p-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
                    <Sparkles size={14} />
                  </div>

                  <p className="text-[10px] font-semibold text-slate-700">
                    Your research assistant
                  </p>
                </div>

                <p className="mt-2 text-[10px] leading-5 text-slate-500">
                  Ask questions, explore your documents, and get
                  reliable answers with source citations.
                </p>
              </div>
            </div>

            {/* Benefits */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                "AI-powered answers",
                "Source citations",
                "Organized research",
              ].map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                  <span className="text-[10px] font-medium leading-4 text-slate-600">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="relative z-10 flex shrink-0 items-center justify-between border-t border-blue-200/70 pt-4">
          <p className="text-xs text-slate-500">
            Read. Ask. Discover.
          </p>
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Papertrail
          </p>
        </div>
      </section>

      {/* RIGHT PANEL */}
      <section className="relative flex min-h-screen flex-col bg-white px-5 py-7 sm:px-10 lg:justify-center lg:px-10 xl:px-14">

        {/* Mobile brand */}
        <div className="mb-6 flex shrink-0 items-center justify-center gap-2.5 lg:hidden">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500 text-white">
            <BookOpen size={19} />
          </div>

          <span className="text-lg font-bold tracking-tight text-slate-900">
            Papertrail
          </span>
        </div>

        {/* Login container */}
        <div className="flex w-full flex-1 flex-col items-center justify-center py-2 lg:flex-none">

          <div className="w-full max-w-[400px]">

            {/* Navigation */}
            <div className="mb-5 flex items-center justify-between">
              <Link
                href="/"
                className="text-xs font-medium text-slate-400 transition hover:text-blue-500"
              >
                ← Back to home
              </Link>

              <Link
                href="/register"
                className="text-xs font-semibold text-blue-500 transition hover:text-blue-600"
              >
                Create account
              </Link>
            </div>

            {/* Heading */}
            <div className="mb-5">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
                <Sparkles size={23} />
              </div>

              <h1 className="text-3xl font-semibold tracking-[-0.045em] text-slate-900">
                Welcome back
              </h1>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Sign in to continue working with your documents.
              </p>
            </div>

            {/* Login form */}
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className="h-10 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    autoComplete="current-password"
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-4 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center justify-center text-slate-400 transition hover:text-blue-500"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs leading-5 text-red-700"
                >
                  {errorMessage}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading || !email.trim() || !password}
                className="mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-blue-500 text-sm font-semibold text-white shadow-lg shadow-blue-500/15 transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            {/* Footer */}
            <div className="mt-5 border-t border-slate-100 pt-4 text-center">
              <p className="text-sm text-slate-500">
                Don't have an account?{" "}
                <Link
                  href="/register"
                  className="font-semibold text-blue-500 transition hover:text-blue-600"
                >
                  Create account
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Mobile footer */}
        <p className="mt-4 text-center text-xs text-slate-400 lg:hidden">
          Your documents. Your research. One workspace.
        </p>
      </section>
    </main>
  );
}
