'use client';

import { useState, useEffect } from 'react';

export default function LoginPage() {
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('netheret_cookie_consent');
    if (!consent) {
      setShowCookieBanner(true);
    }
  }, []);

  const handleAcceptCookies = () => {
    localStorage.setItem('netheret_cookie_consent', 'true');
    setShowCookieBanner(false);
  };

  const handleDeclineCookies = () => {
    localStorage.setItem('netheret_cookie_consent', 'false');
    setShowCookieBanner(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    let isValid = true;
    setEmailError('');
    setPasswordError('');

    if (!email.trim()) {
      setEmailError('Email is required.');
      isValid = false;
    }

    if (!password) {
      setPasswordError('Password is required.');
      isValid = false;
    }

    if (!isValid) return;

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setEmailError(data.error || 'Invalid login credentials.');
      } else {
        window.location.href = '/dashboard';
      }
    } catch {
      setEmailError('Network error. Unable to log in.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden flex flex-col items-center justify-between px-4 py-4 gap-4 bg-[#e8edf3] font-sans text-[#1a1a1a]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-2 focus:outline-[#b45309]"
      >
        Skip to login form
      </a>

      {/* Background gradient matching updated Engineer page */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-gradient-to-b from-[#edf1f7] via-[#dde4ee] to-[#c4d0e0] pointer-events-none z-0"
      />

      {/* --- COMPACT TOP HEADER --- */}
      <header className="relative z-10 w-full max-w-[960px] bg-white/90 backdrop-blur-md border border-white/80 rounded-2xl shadow-[0_6px_22px_rgba(0,0,0,0.08)] flex items-center justify-center px-5 py-2.5 shrink-0">
        <button
          type="button"
          onClick={() => (window.location.href = '/')}
          aria-label="Go back to home"
          className="absolute left-4 w-11 h-11 rounded-xl flex items-center justify-center bg-transparent hover:bg-black/5 border-none cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#b45309]"
        >
          <svg
            className="w-6 h-6 text-[#1E1E1E]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
        </button>

        <div
          role="button"
          tabIndex={0}
          onClick={() => (window.location.href = '/')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') window.location.href = '/';
          }}
          aria-label="Netheret IT Support Home"
          className="w-12 h-11 rounded-lg border border-dashed border-gray-400 bg-gray-100 flex items-center justify-center text-[11px] font-medium text-gray-500 cursor-pointer select-none hover:bg-gray-200/70 transition-colors"
        >
          Icon
        </div>
      </header>

      {/* --- TWO-COLUMN MAIN CONTENT --- */}
      <main
        id="main-content"
        className="relative z-10 w-full max-w-[960px] flex-1 flex flex-col-reverse lg:flex-row items-center lg:items-stretch justify-center gap-5 min-h-0"
      >
        {/* LEFT INFO CARD */}
        <section className="w-full lg:flex-1 bg-white/90 backdrop-blur-md border border-white/80 rounded-2xl shadow-[0_8px_28px_rgba(0,0,0,0.09)] p-6 sm:p-8 flex flex-col items-center justify-center text-black">
          <div className="w-full max-w-[340px] h-24 rounded-xl border border-dashed border-gray-400 bg-gray-100 flex items-center justify-center text-[13px] font-medium text-gray-500 mb-5 select-none">
            Logo Placeholder (489 × 159)
          </div>

          <h1 className="text-[24px] sm:text-[26px] font-semibold leading-tight text-center text-black mb-3">
            Netheret IT Support Portal
          </h1>

          <p className="text-[15.5px] leading-relaxed text-left text-gray-700 mb-5 max-w-[380px]">
            Streamlined ticket management, automated diagnostic guidance, and
            real-time field operations tracking.
          </p>

          <ul className="text-[14.5px] leading-snug text-gray-800 space-y-2.5 max-w-[360px] w-full list-disc pl-5">
            <li>
              <span className="font-semibold text-black">Role-Based Security:</span>{' '}
              Instant, secure routing to your team dashboard.
            </li>
            <li>
              <span className="font-semibold text-black">24/7 Diagnostics:</span>{' '}
              Access Tier 1 knowledge base and auto-suggested fixes.
            </li>
            <li>
              <span className="font-semibold text-black">Field Operations:</span>{' '}
              Real-time job scheduling and offline PWA sync.
            </li>
          </ul>
        </section>

        {/* RIGHT LOGIN CARD */}
        <section className="w-full lg:w-[400px] shrink-0 bg-white/90 backdrop-blur-md border border-white/80 rounded-2xl shadow-[0_8px_28px_rgba(0,0,0,0.09)] p-6 sm:p-8 flex flex-col items-center justify-center">
          <div className="w-[190px] h-14 rounded-lg border border-dashed border-gray-400 bg-gray-100 flex items-center justify-center text-[12px] font-medium text-gray-500 mb-6 select-none">
            Logo Placeholder (244 × 79)
          </div>

          <form
            onSubmit={handleSubmit}
            className="w-full max-w-[300px] flex flex-col"
            noValidate
          >
            {/* EMAIL FIELD */}
            <div className="w-full mb-4 flex flex-col">
              <label
                htmlFor="email"
                className="text-[14px] font-medium text-black mb-1.5"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="name@netheret.co.uk"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError('');
                }}
                className={`w-full h-11 bg-[#f2f4f7] border rounded-lg px-3.5 text-[14.5px] text-[#111827] placeholder:text-gray-500 outline-none transition-colors focus:bg-white focus-visible:ring-2 focus-visible:ring-[#7cc4fa] ${
                  emailError
                    ? 'border-[#dc2626] ring-2 ring-red-200'
                    : 'border-[#c5d0de] focus:border-[#0056b3]'
                }`}
              />
              {emailError && (
                <p
                  role="alert"
                  className="text-[12.5px] text-[#dc2626] mt-1 font-medium"
                >
                  {emailError}
                </p>
              )}
            </div>

            {/* PASSWORD FIELD */}
            <div className="w-full mb-6 flex flex-col">
              <label
                htmlFor="password"
                className="text-[14px] font-medium text-black mb-1.5"
              >
                Password
              </label>
              <div className="relative w-full">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) setPasswordError('');
                  }}
                  className={`w-full h-11 bg-[#f2f4f7] border rounded-lg pl-3.5 pr-11 text-[14.5px] text-[#111827] placeholder:text-gray-500 outline-none transition-colors focus:bg-white focus-visible:ring-2 focus-visible:ring-[#7cc4fa] ${
                    passwordError
                      ? 'border-[#dc2626] ring-2 ring-red-200'
                      : 'border-[#c5d0de] focus:border-[#0056b3]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-md flex items-center justify-center bg-transparent hover:bg-gray-200/70 border-none cursor-pointer text-[#1E1E1E] transition-colors"
                >
                  {showPassword ? (
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  ) : (
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  )}
                </button>
              </div>
              {passwordError && (
                <p
                  role="alert"
                  className="text-[12.5px] text-[#dc2626] mt-1 font-medium"
                >
                  {passwordError}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 bg-[#7cc4fa] hover:bg-[#64b5f6] disabled:opacity-50 text-black font-medium text-[15px] rounded-lg border-none cursor-pointer transition-colors mb-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b45309]"
            >
              {isSubmitting ? 'Logging in...' : 'Login'}
            </button>

            <button
              type="button"
              onClick={() => (window.location.href = '/signup')}
              className="w-full h-11 bg-[#f0f2f5] hover:bg-[#e2e6ec] text-black font-medium text-[15px] rounded-lg border border-gray-300 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b45309]"
            >
              Create Account
            </button>
          </form>
        </section>
      </main>

      {/* --- SLIM FOOTER --- */}
      <footer className="relative z-10 w-full max-w-[960px] bg-white/85 backdrop-blur-md border border-white/80 rounded-xl shadow-[0_4px_18px_rgba(0,0,0,0.07)] px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[13px] text-gray-700 shrink-0">
        <span>© 2026 Netheret IT Support Solutions</span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => (window.location.href = '/accessibility')}
            className="h-9 px-3.5 bg-[#f0f2f5] hover:bg-[#e2e6ec] text-black text-[13px] font-medium rounded-lg border border-gray-300 cursor-pointer transition-colors"
          >
            Accessibility
          </button>
          <button
            type="button"
            onClick={() => (window.location.href = '/help')}
            className="h-9 px-3.5 bg-[#f0f2f5] hover:bg-[#e2e6ec] text-black text-[13px] font-medium rounded-lg border border-gray-300 cursor-pointer transition-colors"
          >
            Help & Support
          </button>
        </div>
      </footer>

      {/* --- COOKIE BANNER --- */}
      {showCookieBanner && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 w-11/12 max-w-lg bg-slate-900 text-white p-4 rounded-2xl shadow-2xl z-50 flex flex-col sm:flex-row items-center justify-between gap-3 border border-slate-700">
          <p className="text-xs text-slate-300">
            We use cookies to improve your experience on Netheret IT Support
            Solutions. Choose your preference below.
          </p>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDeclineCookies}
              className="px-3.5 h-9 text-xs font-semibold bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition border-none cursor-pointer"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={handleAcceptCookies}
              className="px-3.5 h-9 text-xs font-semibold bg-[#7cc4fa] hover:bg-[#64b5f6] text-black rounded-lg transition border-none cursor-pointer"
            >
              Accept
            </button>
          </div>
        </div>
      )}
    </div>
  );
}