'use client';

import { useState } from 'react';

type Role = 'tier1' | 'tier2' | 'tier3' | 'admin' | 'customer';
type Category = 'All' | 'Network' | 'Hardware' | 'Software' | 'Security';

interface KnowledgeArticle {
  id: string;
  title: string;
  category: Exclude<Category, 'All'>;
  errorCode: string;
  summary: string;
  audience: 'All Users' | 'Staff Only';
  steps: string[];
}

const ROLE_LABELS: Record<Role, string> = {
  tier1: 'Tier 1 Help Desk',
  tier2: 'Tier 2 Field Engineer',
  tier3: 'Tier 3 Senior Engineer',
  admin: 'Administrator',
  customer: 'Customer',
};

const ARTICLES: KnowledgeArticle[] = [
  {
    id: 'KB-101',
    title: 'Fix Office Printer Showing Offline',
    category: 'Hardware',
    errorCode: 'ERR-PRN-01',
    summary:
      'Step-by-step checks to restore a networked printer that appears offline in Windows or macOS.',
    audience: 'All Users',
    steps: [
      'Confirm the printer is powered on and connected to the same office Wi-Fi or Ethernet VLAN.',
      'Check the paper tray and screen for stalled alerts or low-toner locks.',
      'Restart the Print Spooler service on the affected workstation.',
      'Print a network configuration sheet to verify the IP address has not changed.',
    ],
  },
  {
    id: 'KB-102',
    title: 'Resolving Intermittent Wi-Fi Drop-Outs',
    category: 'Network',
    errorCode: 'ERR-NET-04',
    summary:
      'Quick diagnostics for weak signals, channel interference, or access point roaming issues.',
    audience: 'All Users',
    steps: [
      'Toggle Wi-Fi off and back on to force reconnection to the nearest access point.',
      'Forget the office SSID and re-enter credentials if authentication loops occur.',
      'Compare speeds against a wired Ethernet connection to isolate wireless interference.',
      'Escalate to Tier 2 if multiple users in the same room lose signal simultaneously.',
    ],
  },
  {
    id: 'KB-103',
    title: 'VPN Connection & Login Error Guide',
    category: 'Security',
    errorCode: 'ERR-VPN-12',
    summary:
      'Troubleshoot failed remote access logins, expired MFA tokens, and gateway timeouts.',
    audience: 'All Users',
    steps: [
      'Verify your internet connection works outside the VPN client.',
      'Check that your authenticator app time is synced automatically.',
      'Sign out of the VPN client completely, clear cached credentials, and sign back in.',
      'Submit a support ticket if your account reports an expired certificate or lockout.',
    ],
  },
  {
    id: 'KB-104',
    title: 'Standard Laptop Imaging Checklist',
    category: 'Software',
    errorCode: 'SOP-DEV-02',
    summary:
      'Internal provisioning steps for deploying a new Windows or macOS business laptop.',
    audience: 'Staff Only',
    steps: [
      'Confirm asset tag is logged in the inventory sheet before starting deployment.',
      'Apply the latest Netheret base OS image and run full security updates.',
      'Install endpoint protection, VPN client, and Microsoft 365 suite.',
      'Verify BitLocker/FileVault encryption is active and hand over to the customer.',
    ],
  },
  {
    id: 'KB-105',
    title: 'Switch Replacement & Cable Verification',
    category: 'Network',
    errorCode: 'SOP-NET-09',
    summary:
      'Pre- and post-replacement checklist for managed office network switches.',
    audience: 'Staff Only',
    steps: [
      'Back up the running configuration from the existing switch before powering down.',
      'Label every patch cable by port number prior to disconnection.',
      'Restore VLAN assignments and verify uplink fiber/Ethernet LEDs show healthy link.',
      'Run a connectivity test from at least two client workstations and document completion.',
    ],
  },
  {
    id: 'KB-106',
    title: 'Resetting a Locked Business Account',
    category: 'Security',
    errorCode: 'ERR-ACC-03',
    summary:
      'How to handle repeated password lockouts and restore access safely.',
    audience: 'All Users',
    steps: [
      'Wait 15 minutes for automatic temporary lockout timers to expire.',
      'Close any background mail apps on phones or tablets that may be retrying an old password.',
      'Use the approved IT password reset portal or contact Tier 1 Help Desk for identity verification.',
      'Enable multi-factor authentication once signed back in.',
    ],
  },
];

const CATEGORIES: Category[] = [
  'All',
  'Network',
  'Hardware',
  'Software',
  'Security',
];

const CATEGORY_STYLES: Record<Exclude<Category, 'All'>, string> = {
  Network: 'bg-sky-50 text-sky-950 border-sky-300',
  Hardware: 'bg-amber-50 text-amber-900 border-amber-300',
  Software: 'bg-emerald-50 text-emerald-950 border-emerald-300',
  Security: 'bg-[#e3d9f0] text-[#35254d] border-[#c4b1dc]',
};

export default function KnowledgeBaseClient({ role }: { role: Role }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [activeArticle, setActiveArticle] = useState<KnowledgeArticle | null>(
    null
  );

  const isCustomer = role === 'customer';
  const homeHref = isCustomer ? '/support' : '/dashboard';
  const canAccessEngineer =
    role === 'tier2' || role === 'tier3' || role === 'admin';
  const canAccessReports = role === 'admin';

  const visibleArticles = ARTICLES.filter((article) => {
    if (isCustomer && article.audience === 'Staff Only') return false;
    const matchesCategory =
      selectedCategory === 'All' || article.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.summary.toLowerCase().includes(q) ||
      article.errorCode.toLowerCase().includes(q) ||
      article.id.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden flex flex-col items-center justify-between px-4 py-4 gap-4 bg-[#f1eef5] font-sans text-[#18151f]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-2 focus:outline-[#6b4d91]"
      >
        Skip to main content
      </a>

      {/* Soft lavender-mist background gradient */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-gradient-to-b from-[#f5f2f9] via-[#ece6f4] to-[#dfd5ea] pointer-events-none z-0"
      />

      {/* --- NAVBAR --- */}
      <header className="relative z-10 w-full max-w-[1160px] bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex flex-wrap items-center gap-6">
          <a
            href={homeHref}
            aria-label="Netheret Home"
            className="w-10 h-10 rounded-lg overflow-hidden bg-[#f7f3fa] border border-[#e3d9f0] flex items-center justify-center shrink-0 hover:bg-[#ede6f6] transition-colors focus-visible:outline-2 focus-visible:outline-[#6b4d91]"
          >
            <img
              src="/images/netheret_icon.png"
              alt="Netheret IT Support Solutions icon"
              className="w-full h-full object-contain"
            />
          </a>

          <nav
            aria-label="Main navigation"
            className="flex flex-wrap items-center gap-5 text-[15px] text-[#1e142e]"
          >
            {isCustomer ? (
              <a
                href="/support"
                className="hover:underline underline-offset-4"
              >
                Support
              </a>
            ) : (
              <>
                <a
                  href="/dashboard"
                  className="hover:underline underline-offset-4"
                >
                  Dashboard
                </a>
                <a
                  href="/tickets"
                  className="hover:underline underline-offset-4"
                >
                  Tickets
                </a>
              </>
            )}
            <a
              href="/knowledge"
              aria-current="page"
              className="font-semibold underline underline-offset-4"
            >
              Knowledge Base
            </a>
            {canAccessEngineer && (
              <a
                href="/engineer"
                className="hover:underline underline-offset-4"
              >
                Field Schedule
              </a>
            )}
            {canAccessReports && (
              <a href="/reports" className="hover:underline underline-offset-4">
                Reports
              </a>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <span className="flex items-center gap-2 text-[13.5px] text-[#1e142e] bg-[#f7f3fa] border border-[#cfc5db] px-3 py-1.5 rounded-full">
            <svg
              className="w-4 h-4 text-[#4a3961]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
            <span>{ROLE_LABELS[role]}</span>
          </span>
          <a
            href="/login"
            className="h-9 px-3.5 flex items-center rounded-lg bg-[#f7f3fa] hover:bg-[#ede6f6] border border-[#cfc5db] text-[13px] font-medium text-[#1e142e] transition-colors focus-visible:outline-2 focus-visible:outline-[#6b4d91]"
          >
            Sign Out
          </a>
        </div>
      </header>

      {/* --- MAIN CONTENT --- */}
      <main
        id="main-content"
        className="relative z-10 w-full max-w-[1160px] flex-1 flex flex-col gap-5 my-1"
      >
        {/* SEARCH & FILTER HEADER CARD */}
        <section className="w-full bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_8px_28px_rgba(30,20,46,0.07)] p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="inline-block text-[12px] font-semibold uppercase tracking-wider text-[#4a3961] bg-[#e3d9f0] px-3 py-1 rounded-full mb-2">
                {isCustomer ? 'Self-Service Help' : 'Internal & Public Guides'}
              </p>
              <h1 className="text-[24px] sm:text-[28px] font-semibold text-[#18151f]">
                Knowledge Base
              </h1>
              <p className="text-[14.5px] text-[#3c314a] mt-1">
                Search step-by-step troubleshooting guides and standard error
                codes.
              </p>
            </div>

            <div className="relative w-full sm:w-[280px] h-10 bg-[#f7f3fa] border border-[#cfc5db] rounded-full flex items-center px-3.5 focus-within:ring-2 focus-within:ring-[#6b4d91]/40 focus-within:border-[#6b4d91] focus-within:bg-white transition-colors">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search guides or error codes..."
                aria-label="Search knowledge base"
                className="w-full bg-transparent border-none outline-none text-[14px] text-[#18151f] placeholder:text-[#6e6080] pr-6"
              />
              <svg
                className="w-4 h-4 text-[#6e6080] shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`h-8 px-3.5 rounded-lg text-[13px] cursor-pointer border transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#6b4d91] ${
                  selectedCategory === category
                    ? 'bg-[#7cc4fa] hover:bg-[#64b5f6] border-[#7cc4fa] text-[#111827] font-medium'
                    : 'bg-[#f7f3fa] hover:bg-[#ede6f6] border-[#cfc5db] text-[#2a2236]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* ARTICLES GRID */}
        <section
          aria-label="Diagnostic guides"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {visibleArticles.length === 0 ? (
            <div className="col-span-full bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl p-10 text-center text-[#4f435e]">
              No matching guides found. Try clearing your search or category
              filter.
            </div>
          ) : (
            visibleArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] hover:border-[#6b4d91] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-block px-2.5 py-0.5 text-[11.5px] font-medium rounded-full border ${CATEGORY_STYLES[article.category]}`}
                    >
                      {article.category}
                    </span>
                    <span className="text-[11.5px] font-mono text-[#5e4e73]">
                      {article.errorCode}
                    </span>
                  </div>
                  <h2 className="text-[16.5px] font-semibold text-[#18151f] leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-[13.5px] text-[#3c314a] leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#e3d9f0]">
                  <span className="text-[12px] text-[#5e4e73]">
                    {article.id}
                    {!isCustomer && article.audience === 'Staff Only'
                      ? ' · Staff Only'
                      : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="h-8 px-3.5 rounded-lg bg-[#7cc4fa] hover:bg-[#64b5f6] text-[#111827] font-medium text-[13px] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#6b4d91]"
                  >
                    View Steps
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </main>

      {/* --- FOOTER --- */}
      <footer className="relative z-10 w-full max-w-[1160px] bg-white/85 backdrop-blur-md border border-[#e3d9f0] rounded-xl shadow-[0_4px_18px_rgba(30,20,46,0.05)] px-5 py-2 flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#4f435e] shrink-0">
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

      {/* --- ARTICLE STEPS MODAL --- */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-[#18151f]/40 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="kb-modal-title"
            className="w-full max-w-[520px] bg-white rounded-2xl shadow-2xl border border-[#e3d9f0] p-6 text-[#18151f]"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span
                className={`inline-block px-2.5 py-0.5 text-[11.5px] font-medium rounded-full border ${CATEGORY_STYLES[activeArticle.category]}`}
              >
                {activeArticle.category} · {activeArticle.errorCode}
              </span>
              <span className="text-[12px] text-[#5e4e73]">
                {activeArticle.id}
              </span>
            </div>

            <h3 id="kb-modal-title" className="text-[20px] font-semibold mb-2">
              {activeArticle.title}
            </h3>
            <p className="text-[14px] text-[#3c314a] mb-4">
              {activeArticle.summary}
            </p>

            <ol className="space-y-2.5 text-[14px] text-[#2a2236] list-decimal pl-5 mb-5">
              {activeArticle.steps.map((step, index) => (
                <li key={index} className="leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>

            <div className="flex justify-end gap-2">
              {isCustomer && (
                <a
                  href="/support"
                  className="px-4 h-9 flex items-center rounded-lg bg-[#f7f3fa] hover:bg-[#ede6f6] border border-[#cfc5db] text-[#1e142e] text-[13.5px] font-medium transition-colors"
                >
                  Open a Ticket
                </a>
              )}
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-4 h-9 rounded-lg bg-[#7cc4fa] hover:bg-[#64b5f6] text-[#111827] font-medium text-[13.5px] cursor-pointer transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}