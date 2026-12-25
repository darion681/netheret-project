'use client';

export default function LandingPage() {
  return (
    <div className="min-h-screen w-full relative overflow-x-hidden flex flex-col items-center justify-between px-4 py-4 gap-4 bg-[#f1eef5] font-sans text-[#18151f]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-2 focus:outline-[#6b4d91]"
      >
        Skip to main content
      </a>

      <div
        aria-hidden="true"
        className="fixed inset-0 bg-gradient-to-b from-[#f5f2f9] via-[#ece6f4] to-[#dfd5ea] pointer-events-none z-0"
      />

      {/* --- NAVBAR --- */}
      <header className="relative z-10 w-full max-w-[1160px] bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <a
            href="/"
            aria-label="Netheret Home"
            className="w-10 h-10 rounded-lg overflow-hidden bg-[#f7f3fa] border border-[#e3d9f0] flex items-center justify-center shrink-0 hover:bg-[#ede6f6] transition-colors focus-visible:outline-2 focus-visible:outline-[#6b4d91]"
          >
            <img
              src="/images/netheret_icon.png"
              alt="Netheret IT Support Solutions icon"
              className="w-full h-full object-contain"
            />
          </a>
          <span className="text-[16px] font-semibold text-[#18151f]">
            Netheret IT Support Solutions
          </span>
        </div>

        <nav
          aria-label="Main navigation"
          className="flex flex-wrap items-center gap-2.5"
        >
          <a
            href="/accessibility"
            className="h-9 px-3.5 flex items-center rounded-lg bg-[#f7f3fa] hover:bg-[#ede6f6] border border-[#cfc5db] text-[13.5px] font-medium text-[#1e142e] transition-colors focus-visible:outline-2 focus-visible:outline-[#6b4d91]"
          >
            Accessibility
          </a>
          <a
            href="/help"
            className="h-9 px-3.5 flex items-center rounded-lg bg-[#f7f3fa] hover:bg-[#ede6f6] border border-[#cfc5db] text-[13.5px] font-medium text-[#1e142e] transition-colors focus-visible:outline-2 focus-visible:outline-[#6b4d91]"
          >
            Help & Support
          </a>
          <a
            href="/login"
            className="h-9 px-4 flex items-center rounded-lg bg-[#7cc4fa] hover:bg-[#64b5f6] text-[13.5px] font-medium text-[#111827] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b4d91]"
          >
            Sign In
          </a>
        </nav>
      </header>

      {/* --- MAIN CONTENT --- */}
      <main
        id="main-content"
        className="relative z-10 w-full max-w-[1160px] flex-1 flex flex-col justify-center gap-5 my-2"
      >
        {/* HERO CARD */}
        <section className="w-full bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_8px_28px_rgba(30,20,46,0.07)] p-7 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 max-w-[620px]">
            <p className="inline-block text-[12px] font-semibold uppercase tracking-wider text-[#4a3961] bg-[#e3d9f0] px-3 py-1 rounded-full mb-4">
              IT Support for Small Businesses
            </p>
            <h1 className="text-[28px] sm:text-[36px] font-semibold leading-tight text-[#18151f] mb-4">
              Reliable IT infrastructure, help desk support, and on-site
              maintenance.
            </h1>
            <p className="text-[15.5px] leading-relaxed text-[#3c314a] mb-6">
              Netheret IT Support Solutions helps small businesses stay
              connected and productive—from designing and installing new
              networks to providing Tier 1 to Tier 3 technical support and
              scheduled field maintenance.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/login"
                className="h-11 px-6 flex items-center justify-center rounded-lg bg-[#7cc4fa] hover:bg-[#64b5f6] text-[#111827] font-medium text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b4d91]"
              >
                Sign In to Portal
              </a>
            </div>
          </div>

          <div className="w-full md:w-[310px] shrink-0 bg-[#f7f3fa] border border-[#cfc5db] rounded-xl p-5 flex flex-col items-center gap-3 text-center">
            <div className="w-full h-24 rounded-lg bg-white border border-[#e3d9f0] p-2 flex items-center justify-center overflow-hidden">
              <img
                src="/images/netheret_logo.png"
                alt="Netheret IT Support Solutions logo"
                className="max-w-full max-h-full object-contain"
              />
            </div>
            <p className="text-[14px] font-semibold text-[#18151f]">
              Staff & Customer Portal
            </p>
            <p className="text-[13px] text-[#4f435e] leading-snug">
              Log support tickets, browse diagnostic guides, and track on-site
              engineer visits with role-based access.
            </p>
          </div>
        </section>

        {/* SERVICES GRID */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <h2 id="services-heading" className="sr-only">
            Our Services
          </h2>

          <article className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-5 flex flex-col gap-2">
            <div className="w-9 h-9 rounded-lg bg-[#e3d9f0] flex items-center justify-center text-[#1e142e] mb-1">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <rect x="2" y="3" width="20" height="8" rx="2" />
                <rect x="2" y="13" width="20" height="8" rx="2" />
                <line x1="6" y1="7" x2="6.01" y2="7" />
                <line x1="6" y1="17" x2="6.01" y2="17" />
              </svg>
            </div>
            <h3 className="text-[16.5px] font-semibold text-[#18151f]">
              IT Infrastructure
            </h3>
            <p className="text-[14px] leading-relaxed text-[#3c314a]">
              Design and installation of reliable IT systems, networks, and
              hardware tailored to small business offices.
            </p>
          </article>

          <article className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-5 flex flex-col gap-2">
            <div className="w-9 h-9 rounded-lg bg-[#e3d9f0] flex items-center justify-center text-[#1e142e] mb-1">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <h3 className="text-[16.5px] font-semibold text-[#18151f]">
              Tier 1–3 Help Desk
            </h3>
            <p className="text-[14px] leading-relaxed text-[#3c314a]">
              Structured technical support from initial troubleshooting and
              knowledge base fixes through to specialist escalations.
            </p>
          </article>

          <article className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-5 flex flex-col gap-2">
            <div className="w-9 h-9 rounded-lg bg-[#e3d9f0] flex items-center justify-center text-[#1e142e] mb-1">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
              </svg>
            </div>
            <h3 className="text-[16.5px] font-semibold text-[#18151f]">
              Service & Maintenance
            </h3>
            <p className="text-[14px] leading-relaxed text-[#3c314a]">
              Ongoing servicing, scheduled on-site visits, and live job
              progression updates to keep existing systems running smoothly.
            </p>
          </article>
        </section>

        {/* HOW THE PORTAL WORKS */}
        <section
          id="portal-overview"
          aria-labelledby="portal-heading"
          className="w-full bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-6 flex flex-col gap-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="portal-heading"
              className="text-[19px] font-semibold text-[#18151f]"
            >
              How the Support Portal Works
            </h2>
            <span className="text-[12.5px] font-medium text-[#4a3961] bg-[#f7f3fa] border border-[#cfc5db] px-3 py-1 rounded-full">
              Role-Based Access
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#f7f3fa] border border-[#e3d9f0] rounded-xl p-4 flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold uppercase tracking-wide text-[#5e4e73]">
                Step 1 · Customers
              </span>
              <h3 className="text-[15px] font-semibold text-[#18151f]">
                Submit & Track Tickets
              </h3>
              <p className="text-[13.5px] text-[#3c314a] leading-relaxed">
                Log IT issues with priority levels, view diagnostic guides, and
                follow ticket status from open to resolved.
              </p>
            </div>

            <div className="bg-[#f7f3fa] border border-[#e3d9f0] rounded-xl p-4 flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold uppercase tracking-wide text-[#5e4e73]">
                Step 2 · Tier 1 Help Desk
              </span>
              <h3 className="text-[15px] font-semibold text-[#18151f]">
                Triage & Escalate
              </h3>
              <p className="text-[13.5px] text-[#3c314a] leading-relaxed">
                Resolve common faults with the knowledge base or escalate
                complex hardware and network issues to field engineers.
              </p>
            </div>

            <div className="bg-[#f7f3fa] border border-[#e3d9f0] rounded-xl p-4 flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold uppercase tracking-wide text-[#5e4e73]">
                Step 3 · Tier 2/3 & Admin
              </span>
              <h3 className="text-[15px] font-semibold text-[#18151f]">
                Field Jobs & Reports
              </h3>
              <p className="text-[13.5px] text-[#3c314a] leading-relaxed">
                Manage scheduled on-site jobs with offline sync controls, and
                review team performance metrics in admin reports.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* --- FOOTER --- */}
      <footer className="relative z-10 w-full max-w-[1160px] bg-white/85 backdrop-blur-md border border-[#e3d9f0] rounded-xl shadow-[0_4px_18px_rgba(30,20,46,0.05)] px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#4f435e] shrink-0">
        <span>© 2026 Netheret IT Support Solutions</span>
        <div className="flex items-center gap-4">
          <a
            href="/privacy-policy"
            className="hover:text-[#18151f] hover:underline"
          >
            Privacy Policy
          </a>
          <a
            href="/terms-of-use"
            className="hover:text-[#18151f] hover:underline"
          >
            Terms of Use
          </a>
        </div>
      </footer>
    </div>
  );
}