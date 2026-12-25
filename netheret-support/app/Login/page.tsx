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
  const [signupNotice, setSignupNotice] = useState(false);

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
    <div className="min-h-screen w-full relative overflow-x-hidden flex flex-col items-center justify-between px-4 py-4 gap-4 bg-[#f1eef5] font-sans text-[#18151f]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-2 focus:outline-[#6b4d91]"
      >
        Skip to login form
      </a>

      {/* Soft lavender-mist background gradient */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-gradient-to-b from-[#f5f2f9] via-[#ece6f4] to-[#dfd5ea] pointer-events-none z-0"
      />

      {/* --- COMPACT TOP HEADER --- */}
      <header className="relative z-10 w-full max-w-[960px] bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] flex items-center justify-center px-5 py-2.5 shrink-0">
        <button
          type="button"
          onClick={() => (window.location.href = '/')}
          aria-label="Go back to home"
          className="absolute left-4 w-11 h-11 rounded-xl flex items-center justify-center bg-transparent hover:bg-[#ede6f6] border-none cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#6b4d91]"
        >
          <svg
            className="w-6 h-6 text-[#1e142e]"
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
          className="w-12 h-11 rounded-lg overflow-hidden bg-[#f7f3fa] border border-[#e3d9f0] flex items-center justify-center cursor-pointer hover:bg-[#ede6f6] transition-colors focus-visible:outline-2 focus-visible:outline-[#6b4d91]"
        >
          <img
            src="/images/netheret_icon.png"
            alt="Netheret IT Support Solutions icon"
            className="w-full h-full object-contain"
          />
        </div>
      </header>

      {/* --- TWO-COLUMN MAIN CONTENT --- */}
      <main
        id="main-content"
        className="relative z-10 w-full max-w-[960px] flex-1 flex flex-col-reverse lg:flex-row items-center lg:items-stretch justify-center gap-5 min-h-0"
      >
        {/* LEFT INFO CARD */}
        <section className="w-full lg:flex-1 bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_8px_28px_rgba(30,20,46,0.07)] p-6 sm:p-8 flex flex-col items-center justify-center text-[#18151f]">
          <div className="w-full max-w-[340px] h-24 rounded-xl bg-white border border-[#e3d9f0] p-2 flex items-center justify-center overflow-hidden mb-5">
            <img
              src="/images/netheret_logo.png"
              alt="Netheret IT Support Solutions logo"
              className="max-w-full max-h-full object-contain"
            />
          </div>

          <h1 className="text-[24px] sm:text-[26px] font-semibold leading-tight text-center text-[#18151f] mb-3">
            Netheret IT Support Portal
          </h1>

          <p className="text-[15.5px] leading-relaxed text-left text-[#3c314a] mb-5 max-w-[380px]">
            Streamlined ticket management, automated diagnostic guidance, and
            real-time field operations tracking.
          </p>

          <ul className="text-[14.5px] leading-snug text-[#2a2236] space-y-2.5 max-w-[360px] w-full list-disc pl-5">
            <li>
              <span className="font-semibold text-[#18151f]">
                Role-Based Security:
              </span>{' '}
              Instant, secure routing to your team dashboard.
            </li>
            <li>
              <span className="font-semibold text-[#18151f]">
                24/7 Diagnostics:
              </span>{' '}
              Access Tier 1 knowledge base and auto-suggested fixes.
            </li>
            <li>
              <span className="font-semibold text-[#18151f]">
                Field Operations:
              </span>{' '}
              Real-time job scheduling and offline PWA sync.
            </li>
          </ul>
        </section>

        {/* RIGHT LOGIN CARD */}
        <section className="w-full lg:w-[400px] shrink-0 bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_8px_28px_rgba(30,20,46,0.07)] p-6 sm:p-8 flex flex-col items-center justify-center">
          <div className="w-[190px] h-14 rounded-lg bg-white border border-[#e3d9f0] p-1.5 flex items-center justify-center overflow-hidden mb-6">
            <img
              src="/images/netheret_logo.png"
              alt="Netheret IT Support Solutions logo"
              className="max-w-full max-h-full object-contain"
            />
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
                className="text-[14px] font-medium text-[#18151f] mb-1.5"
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
                className={`w-full h-11 bg-[#f7f3fa] border rounded-lg px-3.5 text-[14.5px] text-[#18151f] placeholder:text-[#6e6080] outline-none transition-colors focus:bg-white focus-visible:ring-2 focus-visible:ring-[#6b4d91]/40 ${
                  emailError
                    ? 'border-[#dc2626] ring-2 ring-red-200'
                    : 'border-[#cfc5db] focus:border-[#6b4d91]'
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
                className="text-[14px] font-medium text-[#18151f] mb-1.5"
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
                  className={`w-full h-11 bg-[#f7f3fa] border rounded-lg pl-3.5 pr-11 text-[14.5px] text-[#18151f] placeholder:text-[#6e6080] outline-none transition-colors focus:bg-white focus-visible:ring-2 focus-visible:ring-[#6b4d91]/40 ${
                    passwordError
                      ? 'border-[#dc2626] ring-2 ring-red-200'
                      : 'border-[#cfc5db] focus:border-[#6b4d91]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-md flex items-center justify-center bg-transparent hover:bg-[#ede6f6] border-none cursor-pointer text-[#4a3961] transition-colors focus-visible:outline-2 focus-visible:outline-[#6b4d91]"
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
              className="w-full h-11 bg-[#7cc4fa] hover:bg-[#64b5f6] disabled:opacity-50 text-[#111827] font-medium text-[15px] rounded-lg border-none cursor-pointer transition-colors mb-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b4d91]"
            >
              {isSubmitting ? 'Logging in...' : 'Login'}
            </button>

            <button
              type="button"
              onClick={() => setSignupNotice(true)}
              aria-describedby={signupNotice ? 'signup-unavailable' : undefined}
              className="w-full h-11 bg-[#f7f3fa] hover:bg-[#ede6f6] text-[#1e142e] font-medium text-[15px] rounded-lg border border-[#cfc5db] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b4d91]"
            >
              Create Account
            </button>

            {signupNotice && (
              <p
                id="signup-unavailable"
                role="status"
                className="text-[12.5px] font-medium text-amber-900 bg-amber-50 border border-amber-300 rounded-lg px-3 py-2 text-center mt-2.5 leading-snug"
              >
                Account creation is not available at the moment. Contact your IT
                administrator to request access.
              </p>
            )}
          </form>
        </section>
      </main>

      {/* --- SLIM FOOTER --- */}
      <footer className="relative z-10 w-full max-w-[960px] bg-white/85 backdrop-blur-md border border-[#e3d9f0] rounded-xl shadow-[0_4px_18px_rgba(30,20,46,0.05)] px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#4f435e] shrink-0">
        <span>© 2026 Netheret IT Support Solutions</span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => (window.location.href = '/accessibility')}
            className="h-9 px-3.5 bg-[#f7f3fa] hover:bg-[#ede6f6] text-[#1e142e] text-[13px] font-medium rounded-lg border border-[#cfc5db] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#6b4d91]"
          >
            Accessibility
          </button>
          <button
            type="button"
            onClick={() => (window.location.href = '/help')}
            className="h-9 px-3.5 bg-[#f7f3fa] hover:bg-[#ede6f6] text-[#1e142e] text-[13px] font-medium rounded-lg border border-[#cfc5db] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#6b4d91]"
          >
            Help & Support
          </button>
        </div>
      </footer>

      {/* --- COOKIE BANNER --- */}
      {showCookieBanner && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 w-11/12 max-w-lg bg-[#1e142e] text-white p-4 rounded-2xl shadow-2xl z-50 flex flex-col sm:flex-row items-center justify-between gap-3 border border-[#3c2a54]">
          <p className="text-xs text-[#e3d9f0]">
            We use cookies to improve your experience on Netheret IT Support
            Solutions. Choose your preference below.
          </p>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDeclineCookies}
              className="px-3.5 h-9 text-xs font-semibold bg-[#3c2a54] hover:bg-[#4e386d] text-white rounded-lg transition border-none cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={handleAcceptCookies}
              className="px-3.5 h-9 text-xs font-semibold bg-[#7cc4fa] hover:bg-[#64b5f6] text-[#111827] rounded-lg transition border-none cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              Accept
            </button>
          </div>
        </div>
      )}
    </div>
  );
}