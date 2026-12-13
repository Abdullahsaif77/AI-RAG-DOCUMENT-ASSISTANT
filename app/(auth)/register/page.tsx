"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Eye,
  EyeOff,
  FileText,
  Files,
  Loader2,
  MessageSquare,
  Quote,
  Sparkles,
} from "lucide-react";

import { useRegisterMutation } from "../../../src/store/api/authApi";

export default function RegisterPage() {
  const router = useRouter();

  const [register, { isLoading, error }] = useRegisterMutation();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formError, setFormError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    if (password !== confirmPassword) {
      setFormError("Passwords do not match.");
      return;
    }

    try {
      await register({ username, email, password }).unwrap();
      router.push("/login");
    } catch (err) {
      console.error("Registration failed:", err);
    }
  };

  const errorMessage =
    error && "data" in error
      ? (error.data as { detail?: string })?.detail
      : "Unable to create your account. Please try again.";

  return (
    <main className="min-h-screen bg-white lg:grid lg:min-h-screen lg:grid-cols-2">
      {/* LEFT PANEL */}
      <section className="relative hidden min-h-screen flex-col overflow-hidden bg-[#EFF6FF] px-8 py-6 lg:flex xl:px-12 xl:py-7">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-blue-200/60" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-[350px] w-[350px] rounded-full border border-blue-200/60" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-blue-200/30 blur-3xl" />

        {/* Brand */}
        <Link href="/" className="relative z-10 flex w-fit shrink-0 items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 text-white shadow-lg shadow-blue-500/20">
            <BookOpen size={21} />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Papertrail
          </span>
        </Link>

        {/* Main content */}
        <div className="relative z-10 flex flex-1 flex-col justify-center py-2">
          <div className="flex w-full max-w-[600px] flex-col">
            <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-3 py-1.5 text-xs font-semibold text-blue-600">
              <Sparkles size={13} />
              YOUR PERSONAL AI RESEARCH ASSISTANT
            </div>

            <h1 className="max-w-[540px] text-3xl font-semibold leading-[1.12] tracking-[-0.05em] text-slate-900 xl:text-4xl">
              Turn your documents into
              <span className="text-blue-500"> knowledge.</span>
            </h1>

            <p className="mt-3 max-w-[460px] text-sm leading-7 text-slate-600 xl:text-[15px]">
              Read smarter, find answers faster, and understand what matters.
              Your documents and AI research assistant, together in one place.
            </p>

            {/* Product illustration */}
            <div className="relative mt-5 rounded-3xl border border-blue-100 bg-white/75 p-4 shadow-xl shadow-blue-900/5 backdrop-blur-sm xl:mt-5 xl:p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500 text-white">
                    <BookOpen size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-800">
                      Papertrail workspace
                    </p>
                    <p className="truncate text-[10px] text-slate-400">
                      Your documents, connected
                    </p>
                  </div>
                </div>

                <span className="shrink-0 rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-medium text-green-700">
                  Ready to explore
                </span>
              </div>

              {/* Document and knowledge flow */}
              <div className="grid grid-cols-[1fr_40px_1fr] items-stretch gap-2">
                {/* Documents */}
                <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-3">
                  <div className="mb-2 flex items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
                      <Files size={17} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-slate-800">
                        Your documents
                      </p>
                      <p className="truncate text-[9px] text-slate-400">
                        PDF library
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    {["Research paper.pdf", "Business report.pdf", "Study notes.pdf"].map((file) => (
                      <div
                        key={file}
                        className="flex min-w-0 items-center gap-2 rounded-lg bg-slate-50 px-2 py-1.5"
                      >
                        <FileText size={13} className="shrink-0 text-blue-500" />
                        <span className="truncate text-[9px] text-slate-600">
                          {file}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Connection */}
                <div className="flex items-center justify-center">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-white shadow-md shadow-blue-500/20">
                    <ArrowRight size={16} />
                  </div>
                </div>

                {/* Knowledge */}
                <div className="flex flex-col rounded-2xl border border-blue-100 bg-blue-50/70 p-3">
                  <div className="mb-2 flex items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-blue-500 shadow-sm">
                      <Sparkles size={17} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-slate-800">
                        AI insights
                      </p>
                      <p className="truncate text-[9px] text-slate-400">
                        Knowledge base
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="rounded-lg border border-blue-100 bg-white p-2">
                      <p className="text-[9px] font-semibold text-slate-700">
                        Ask questions
                      </p>
                      <p className="mt-0.5 text-[8px] leading-4 text-slate-400">
                        Understand your content
                      </p>
                    </div>
                    <div className="rounded-lg border border-blue-100 bg-white p-2">
                      <p className="text-[9px] font-semibold text-slate-700">
                        Find answers
                      </p>
                      <p className="mt-0.5 text-[8px] leading-4 text-slate-400">
                        Discover useful insights
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Answer preview */}
              <div className="mt-2.5 rounded-xl border border-slate-100 bg-white p-2.5">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
                    <MessageSquare size={14} />
                  </div>
                  <p className="text-[10px] font-semibold text-slate-700">
                    Answers you can verify
                  </p>
                </div>

                <p className="mt-1.5 text-[10px] leading-5 text-slate-500">
                  Explore important findings and get answers grounded in your
                  uploaded documents.
                </p>

                <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-md border border-blue-100 bg-blue-50 px-2 py-1 text-[9px] font-medium text-blue-600">
                  <Quote size={11} />
                  Source citation · Page reference
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="mt-3 grid grid-cols-3 gap-3">
              {[
                "AI-powered answers",
                "Source citations",
                "Organized research",
              ].map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <Check size={13} className="shrink-0 text-blue-500" />
                  <span className="text-[10px] font-medium leading-4 text-slate-600">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="relative z-10 flex shrink-0 items-center justify-between border-t border-blue-200/70 pt-4 mt-4">
          <p className="text-xs text-slate-500">Read. Ask. Discover.</p>
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Papertrail
          </p>
        </div>
      </section>

      {/* RIGHT PANEL */}
      <section className="relative flex min-h-screen flex-col bg-white px-5 py-6 sm:px-10 lg:justify-center lg:px-10 xl:px-14">
        
        {/* Mobile brand */}
        <div className="mb-6 flex shrink-0 items-center gap-2.5 lg:hidden">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500 text-white">
            <BookOpen size={19} />
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            Papertrail
          </span>
        </div>

        {/* Form Container */}
        <div className="flex w-full flex-1 flex-col items-center justify-center py-1 lg:flex-none">
          <div className="w-full max-w-[400px]">
            
            {/* Top Navigation links */}
            <div className="mb-5 flex items-center justify-between">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition hover:text-blue-500"
              >
                <ArrowLeft size={14} />
                Back to home
              </Link>

              <Link
                href="/login"
                className="text-xs font-semibold text-blue-500 transition hover:text-blue-600"
              >
                Sign in
              </Link>
            </div>

            {/* Heading */}
            <div className="mb-4">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
                <Sparkles size={23} />
              </div>

              <h2 className="text-3xl font-semibold tracking-[-0.045em] text-slate-900">
                Create your account
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Start exploring your documents with your personal AI research
                assistant.
              </p>
            </div>

            {/* Registration form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label
                  htmlFor="username"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Username
                </label>

                <input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Choose a username"
                  minLength={3}
                  maxLength={50}
                  required
                  autoComplete="username"
                  className="h-10 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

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
                    placeholder="At least 6 characters"
                    minLength={6}
                    maxLength={72}
                    required
                    autoComplete="new-password"
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-4 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center justify-center text-slate-400 transition hover:text-blue-500"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Confirm password
                </label>

                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    required
                    autoComplete="new-password"
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-4 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center justify-center text-slate-400 transition hover:text-blue-500"
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {(formError || error) && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs leading-5 text-red-700"
                >
                  {formError || errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={
                  isLoading ||
                  !username.trim() ||
                  !email.trim() ||
                  !password ||
                  !confirmPassword
                }
                className="mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-blue-500 text-sm font-semibold text-white shadow-lg shadow-blue-500/15 transition hover:-translate-y-0.5 hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create your account
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            {/* Sign in Footer */}
            <div className="mt-4 border-t border-slate-100 pt-4 text-center">
              <p className="text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-blue-500 transition hover:text-blue-600"
                >
                  Sign in
                </Link>
              </p>
            </div>
            
          </div>
        </div>
      </section>
    </main>
  );
}