"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  MailCheck,
  Shield,
  User,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function LoginFormView({ redirectTo = "/account" }: { redirectTo?: string }) {
  const { loginDemo } = useStore();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    loginDemo(email);
    setStatus("Signed in! Redirecting...");
    router.push(redirectTo);
  };

  return (
    <div className="mx-auto max-w-md animate-fade-up rounded-[2px] border border-[#D2D0C9] bg-white p-6 sm:p-9">
      <div className="mb-6">
        <p
          className="text-[10px] font-medium uppercase tracking-[1px] text-[#806A45]"
          style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
        >
          CLIENT PORTAL
        </p>
        <h1
          className="mt-2 text-[26px] font-semibold tracking-tight text-[#171717] leading-[1.15]"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          Sign in to Hind Kitchen World
        </h1>
        <p className="mt-1.5 text-[13px] text-[#626262]">
          Enter your email and password to access your account.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
            Email Address
          </label>
          <div className="relative mt-1.5">
            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              suppressHydrationWarning
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-3.5 text-sm text-[#18181B] placeholder:text-slate-400 focus:border-[#18181B] focus:bg-white focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
              Password
            </label>
            <Link href="/forgot-password" className="text-xs font-semibold text-[#18181B] hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative mt-1.5">
            <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type={showPw ? "text" : "password"}
              required
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              suppressHydrationWarning
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-10 text-sm text-[#18181B] placeholder:text-slate-400 focus:border-[#18181B] focus:bg-white focus:outline-none transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPw(!showPw)}
              aria-label="Toggle password visibility"
              suppressHydrationWarning
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#18181B]"
            >
              {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {status && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{status}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          suppressHydrationWarning
          className="group flex h-[46px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#003522] px-4 text-[13px] font-semibold uppercase tracking-[0.8px] text-white transition-colors hover:bg-[#002618] disabled:opacity-70"
        >
          <span>{isSubmitting ? "Signing In..." : "Sign In"}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </form>

      <div className="mt-6 border-t border-[#D8D6D0] pt-4 text-center text-xs text-[#626262]">
        New to Hind Kitchen World?{" "}
        <Link href="/sign-up" className="font-semibold text-[#003522] hover:underline">
          Create an account
        </Link>
      </div>
    </div>
  );
}

export function RegisterFormView({ title = "Create your account" }: { title?: string }) {
  const { loginDemo } = useStore();
  const router = useRouter();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginDemo(email || "newuser@kitchen.in", name || "Member");
    setSubmitted(true);
    router.push("/verify-email");
  };

  return (
    <div className="mx-auto max-w-md animate-fade-up rounded-[2px] border border-[#D2D0C9] bg-white p-6 sm:p-9">
      <div className="mb-6">
        <p
          className="text-[10px] font-medium uppercase tracking-[1px] text-[#806A45]"
          style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
        >
          NEW ACCOUNT
        </p>
        <h1
          className="mt-2 text-[26px] font-semibold tracking-tight text-[#171717] leading-[1.15]"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          {title}
        </h1>
        <p className="mt-1.5 text-[13px] text-[#626262]">
          Fill in your details below to get started.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
              Full Name
            </label>
            <div className="relative mt-1.5">
              <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                required
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                suppressHydrationWarning
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-9 pr-3 text-sm text-[#18181B] placeholder:text-slate-400 focus:border-[#18181B] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
              Kitchen / Brand
            </label>
            <div className="relative mt-1.5">
              <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Optional"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                suppressHydrationWarning
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-9 pr-3 text-sm text-[#18181B] placeholder:text-slate-400 focus:border-[#18181B] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
            Email Address
          </label>
          <div className="relative mt-1.5">
            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              suppressHydrationWarning
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-3.5 text-sm text-[#18181B] placeholder:text-slate-400 focus:border-[#18181B] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
            Password
          </label>
          <div className="relative mt-1.5">
            <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type={showPw ? "text" : "password"}
              required
              minLength={6}
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              suppressHydrationWarning
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-10 text-sm text-[#18181B] placeholder:text-slate-400 focus:border-[#18181B] focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPw(!showPw)}
              aria-label="Toggle password visibility"
              suppressHydrationWarning
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#18181B]"
            >
              {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {submitted && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Account created! Redirecting...</span>
          </div>
        )}

        <button
          type="submit"
          suppressHydrationWarning
          className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#18181B] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-slate-800"
        >
          <span>Create Account</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </form>

      <div className="mt-6 border-t border-slate-100 pt-4 text-center text-xs text-slate-500">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-[#18181B] hover:underline">
          Sign in
        </Link>
      </div>
    </div>
  );
}

export function ForgotPasswordView() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-md animate-fade-up rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 text-[#18181B]">
        <KeyRound className="h-5 w-5" />
      </div>
      <h1 className="text-2xl font-extrabold text-[#18181B]">Forgot your password?</h1>
      <p className="mt-1 text-xs text-slate-500">
        Enter the email linked to your account and we&apos;ll send a reset link.
      </p>

      {sent ? (
        <div className="mt-6 space-y-4">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-medium text-emerald-800">
            Reset link dispatched to <span className="font-bold">{email}</span>.
          </div>
          <Link
            href="/reset-password"
            className="block w-full rounded-xl bg-[#18181B] px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-white hover:bg-slate-800"
          >
            Continue to Reset Password
          </Link>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="mt-6 space-y-4"
        >
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              suppressHydrationWarning
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:border-[#18181B] focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            suppressHydrationWarning
            className="w-full rounded-xl bg-[#18181B] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-slate-800"
          >
            Send Reset Link
          </button>
        </form>
      )}

      <div className="mt-5 text-center text-xs">
        <Link href="/login" className="font-semibold text-slate-500 hover:text-[#18181B]">
          Back to Sign In
        </Link>
      </div>
    </div>
  );
}

export function ResetPasswordView() {
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [done, setDone] = useState(false);

  return (
    <div className="mx-auto max-w-md animate-fade-up rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-[#18181B]">
        <Lock className="h-5 w-5" />
      </div>
      <h1 className="text-2xl font-extrabold text-[#18181B]">Set a new password</h1>
      <p className="mt-1 text-xs text-slate-500">Choose a strong password for your account.</p>

      {done ? (
        <div className="mt-6 space-y-4">
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-medium text-emerald-800">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <span>Your password has been updated.</span>
          </div>
          <Link
            href="/login"
            className="block w-full rounded-xl bg-[#18181B] px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-white hover:bg-slate-800"
          >
            Sign In with New Password
          </Link>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (pw && pw === confirm) setDone(true);
          }}
          className="mt-6 space-y-4"
        >
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
              New Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              suppressHydrationWarning
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:border-[#18181B] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
              Confirm Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              suppressHydrationWarning
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm focus:border-[#18181B] focus:bg-white focus:outline-none"
            />
          </div>
          {pw && confirm && pw !== confirm && <p className="text-xs text-red-600">Passwords do not match.</p>}
          <button
            type="submit"
            suppressHydrationWarning
            className="w-full rounded-xl bg-[#18181B] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#763918]"
          >
            Update Password
          </button>
        </form>
      )}
    </div>
  );
}

export function VerifyEmailView() {
  const [verified, setVerified] = useState(false);

  return (
    <div className="mx-auto max-w-md animate-fade-up rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-[#18181B]">
        <MailCheck className="h-6 w-6" />
      </div>
      <h1 className="text-2xl font-extrabold text-[#18181B]">
        {verified ? "Email Verified!" : "Verify your email address"}
      </h1>
      <p className="mt-2 text-xs text-slate-600 leading-relaxed">
        {verified
          ? "Your account is active and ready to use."
          : "We sent a verification link to your email. Click below to complete verification."}
      </p>
      <div className="mt-6 flex flex-col gap-2.5">
        {!verified ? (
          <button
            type="button"
            onClick={() => setVerified(true)}
            suppressHydrationWarning
            className="w-full rounded-xl bg-[#18181B] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-slate-800"
          >
            Verify Email Now
          </button>
        ) : (
          <Link
            href="/account"
            className="w-full rounded-xl bg-[#18181B] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#763918]"
          >
            Go to Account
          </Link>
        )}
        <Link href="/shop" className="text-xs font-medium text-slate-500 hover:text-[#18181B]">
          Browse Equipment Catalog
        </Link>
      </div>
    </div>
  );
}

export function LogoutView() {
  const { logoutUser, user } = useStore();
  const [signedOut, setSignedOut] = useState(false);

  const handleLogout = () => {
    logoutUser();
    setSignedOut(true);
  };

  return (
    <div className="mx-auto max-w-md animate-fade-up rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-[#18181B]">
        {signedOut || !user ? <Shield className="h-6 w-6" /> : <LogOut className="h-6 w-6" />}
      </div>
      <h1 className="text-2xl font-extrabold text-[#18181B]">
        {signedOut || !user ? "You are signed out" : "Sign out of your account?"}
      </h1>
      <p className="mt-2 text-xs text-slate-600 leading-relaxed">
        {signedOut || !user
          ? "Your session has been closed securely."
          : `Currently signed in as ${user.name} (${user.email}).`}
      </p>
      <div className="mt-6 flex flex-col gap-2.5">
        {!signedOut && user ? (
          <button
            type="button"
            onClick={handleLogout}
            suppressHydrationWarning
            className="w-full rounded-xl bg-red-600 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-red-700"
          >
            Confirm Sign Out
          </button>
        ) : (
          <Link
            href="/login"
            className="w-full rounded-xl bg-[#18181B] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-slate-800"
          >
            Sign In Again
          </Link>
        )}
        <Link href="/home" className="text-xs font-medium text-slate-500 hover:text-[#18181B]">
          Return to Storefront
        </Link>
      </div>
    </div>
  );
}
