import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

type Role = 'tier1' | 'tier2' | 'tier3' | 'admin' | 'customer';

const ROLE_LABELS: Record<Role, string> = {
  tier1: 'Tier 1 Help Desk',
  tier2: 'Tier 2 Field Engineer',
  tier3: 'Tier 3 Senior Engineer',
  admin: 'Administrator',
  customer: 'Customer',
};

const QUICK_RECENT_TICKETS = [
  {
    id: '#1042',
    customer: 'Acme Ltd',
    issue: 'Printer shows offline on 2nd floor',
    priority: 'High',
    status: 'Open',
  },
  {
    id: '#1043',
    customer: 'Northgate Co',
    issue: 'Intermittent Wi-Fi drop-outs',
    priority: 'Medium',
    status: 'In Progress',
  },
  {
    id: '#1044',
    customer: 'Beacon Health',
    issue: 'VPN login error for remote staff',
    priority: 'High',
    status: 'Escalated',
  },
  {
    id: '#1045',
    customer: 'Cedar Legal',
    issue: 'New laptop imaging request',
    priority: 'Low',
    status: 'Open',
  },
];

const PRIORITY_STYLES: Record<string, string> = {
  High: 'bg-red-50 text-red-900 border-red-300',
  Medium: 'bg-amber-50 text-amber-900 border-amber-300',
  Low: 'bg-emerald-50 text-emerald-950 border-emerald-300',
};

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const role = cookieStore.get('netheret_role')?.value as Role | undefined;

  if (!role) {
    redirect('/login');
  }

  if (role === 'customer') {
    redirect('/support');
  }

  const canAccessEngineer =
    role === 'tier2' || role === 'tier3' || role === 'admin';
  const canAccessReports = role === 'admin';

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
            href="/dashboard"
            aria-label="Netheret Dashboard Home"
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
            <a
              href="/dashboard"
              aria-current="page"
              className="font-semibold underline underline-offset-4"
            >
              Dashboard
            </a>
            <a href="/tickets" className="hover:underline underline-offset-4">
              Tickets
            </a>
            <a
              href="/knowledge"
              className="hover:underline underline-offset-4"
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
        {/* WELCOME BANNER */}
        <section className="w-full bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_8px_28px_rgba(30,20,46,0.07)] p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="inline-block text-[12px] font-semibold uppercase tracking-wider text-[#4a3961] bg-[#e3d9f0] px-3 py-1 rounded-full mb-2">
              {ROLE_LABELS[role]} Workspace
            </p>
            <h1 className="text-[24px] sm:text-[28px] font-semibold text-[#18151f]">
              Welcome back to the Support Portal
            </h1>
            <p className="text-[14.5px] text-[#3c314a] mt-1">
              Quick access to your assigned tools, active ticket queue, and
              operations below.
            </p>
          </div>
          <a
            href="/tickets"
            className="h-10 px-5 flex items-center justify-center rounded-lg bg-[#7cc4fa] hover:bg-[#64b5f6] text-[#111827] font-medium text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b4d91]"
          >
            Open Ticket Queue
          </a>
        </section>

        {/* KPI SUMMARY STRIP */}
        <section
          aria-label="Key metrics"
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            canAccessEngineer ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          } gap-4`}
        >
          <div className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-5">
            <p className="text-[13px] font-medium text-[#5e4e73]">
              Open Tickets
            </p>
            <p className="text-[28px] font-semibold text-[#18151f] mt-1">12</p>
          </div>

          <div className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-5">
            <p className="text-[13px] font-medium text-[#5e4e73]">
              High Priority
            </p>
            <p className="text-[28px] font-semibold text-[#18151f] mt-1">3</p>
          </div>

          <div className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-5">
            <p className="text-[13px] font-medium text-[#5e4e73]">
              Resolved Today
            </p>
            <p className="text-[28px] font-semibold text-[#18151f] mt-1">7</p>
          </div>

          {canAccessEngineer && (
            <div className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-5">
              <p className="text-[13px] font-medium text-[#5e4e73]">
                Scheduled Field Jobs
              </p>
              <p className="text-[28px] font-semibold text-[#18151f] mt-1">6</p>
            </div>
          )}
        </section>

        {/* DYNAMIC ROLE-BASED MODULE CARDS */}
        <section
          aria-labelledby="modules-heading"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <h2 id="modules-heading" className="sr-only">
            Your Available Modules
          </h2>

          {/* Tickets - All Staff */}
          <a
            href="/tickets"
            className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] hover:border-[#6b4d91] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-5 flex flex-col justify-between gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-[#6b4d91]"
          >
            <div>
              <h3 className="text-[16px] font-semibold text-[#18151f]">
                Staff Ticket Queue
              </h3>
              <p className="text-[13.5px] text-[#3c314a] mt-1 leading-relaxed">
                Triage incoming customer requests, update statuses, and escalate
                issues.
              </p>
            </div>
            <span className="text-[13px] font-medium text-[#4a3961]">
              View Tickets →
            </span>
          </a>

          {/* Knowledge Base - All Staff */}
          <a
            href="/knowledge"
            className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] hover:border-[#6b4d91] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-5 flex flex-col justify-between gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-[#6b4d91]"
          >
            <div>
              <h3 className="text-[16px] font-semibold text-[#18151f]">
                Knowledge Base
              </h3>
              <p className="text-[13.5px] text-[#3c314a] mt-1 leading-relaxed">
                Search step-by-step diagnostic guides and standard error codes.
              </p>
            </div>
            <span className="text-[13px] font-medium text-[#4a3961]">
              Browse Guides →
            </span>
          </a>

          {/* Engineer Field Schedule - Tier 2, Tier 3, Admin */}
          {canAccessEngineer && (
            <a
              href="/engineer"
              className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] hover:border-[#6b4d91] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-5 flex flex-col justify-between gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-[#6b4d91]"
            >
              <div>
                <h3 className="text-[16px] font-semibold text-[#18151f]">
                  Engineer Field Schedule
                </h3>
                <p className="text-[13.5px] text-[#3c314a] mt-1 leading-relaxed">
                  Track on-site dispatches, update job progress, and manage PWA
                  sync.
                </p>
              </div>
              <span className="text-[13px] font-medium text-[#4a3961]">
                Open Schedule →
              </span>
            </a>
          )}

          {/* Admin Reports - Admin Only */}
          {canAccessReports && (
            <a
              href="/reports"
              className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] hover:border-[#6b4d91] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-5 flex flex-col justify-between gap-3 transition-colors focus-visible:outline-2 focus-visible:outline-[#6b4d91]"
            >
              <div>
                <h3 className="text-[16px] font-semibold text-[#18151f]">
                  Performance Reports
                </h3>
                <p className="text-[13.5px] text-[#3c314a] mt-1 leading-relaxed">
                  Review SLA compliance, ticket volumes, and resolution times.
                </p>
              </div>
              <span className="text-[13px] font-medium text-[#4a3961]">
                View Reports →
              </span>
            </a>
          )}
        </section>

        {/* RECENT TICKETS PREVIEW */}
        <section className="w-full bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_8px_28px_rgba(30,20,46,0.07)] p-5 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[18px] font-semibold text-[#18151f]">
              Recent Open Tickets
            </h2>
            <a
              href="/tickets"
              className="text-[13px] font-medium text-[#4a3961] hover:underline"
            >
              View all →
            </a>
          </div>

          <div className="w-full bg-white rounded-xl border border-[#cfc5db] overflow-auto">
            <table className="w-full min-w-[520px] border-collapse text-[13.5px] text-[#18151f]">
              <thead className="bg-[#e3d9f0] border-b border-[#cfc5db] text-[#1e142e] font-semibold">
                <tr>
                  <th scope="col" className="py-2.5 px-3 text-left">
                    ID
                  </th>
                  <th scope="col" className="py-2.5 px-3 text-left">
                    Customer
                  </th>
                  <th scope="col" className="py-2.5 px-3 text-left">
                    Issue
                  </th>
                  <th scope="col" className="py-2.5 px-3 text-left">
                    Priority
                  </th>
                  <th scope="col" className="py-2.5 px-3 text-left">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3d9f0]">
                {QUICK_RECENT_TICKETS.map((t) => (
                  <tr
                    key={t.id}
                    className="odd:bg-white even:bg-[#f7f3fa] hover:bg-[#ede6f6]/70 transition-colors"
                  >
                    <td className="py-2.5 px-3 font-medium">{t.id}</td>
                    <td className="py-2.5 px-3 text-[#2a2236]">{t.customer}</td>
                    <td className="py-2.5 px-3 text-[#3c314a]">{t.issue}</td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`inline-block px-2 py-0.5 text-[12px] font-medium rounded-md border ${
                          PRIORITY_STYLES[t.priority] ?? ''
                        }`}
                      >
                        {t.priority}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-[#2a2236]">{t.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
    </div>
  );
}