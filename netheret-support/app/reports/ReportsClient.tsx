'use client';

const CATEGORY_BREAKDOWN = [
  { category: 'Network', count: 42, percentage: 38, color: 'bg-sky-500' },
  { category: 'Hardware', count: 29, percentage: 26, color: 'bg-[#6b4d91]' },
  { category: 'Software', count: 24, percentage: 22, color: 'bg-emerald-500' },
  { category: 'Security', count: 15, percentage: 14, color: 'bg-amber-500' },
];

const TEAM_PERFORMANCE = [
  { team: 'Tier 1 Help Desk', resolved: 64, avgTime: '1.8 hrs', sla: '96%' },
  { team: 'Tier 2 Field Engineers', resolved: 31, avgTime: '4.2 hrs', sla: '92%' },
  { team: 'Tier 3 Senior Engineers', resolved: 15, avgTime: '6.5 hrs', sla: '95%' },
];

export default function ReportsClient() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden flex flex-col items-center justify-between px-4 py-4 gap-4 bg-[#f1eef5] font-sans text-[#18151f]">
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
            <a href="/dashboard" className="hover:underline underline-offset-4">
              Dashboard
            </a>
            <a href="/tickets" className="hover:underline underline-offset-4">
              Tickets
            </a>
            <a href="/knowledge" className="hover:underline underline-offset-4">
              Knowledge Base
            </a>
            <a href="/engineer" className="hover:underline underline-offset-4">
              Field Schedule
            </a>
            <a
              href="/reports"
              aria-current="page"
              className="font-semibold underline underline-offset-4"
            >
              Reports
            </a>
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
            <span>Administrator</span>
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
        {/* HEADER */}
        <section className="w-full bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_8px_28px_rgba(30,20,46,0.07)] p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="inline-block text-[12px] font-semibold uppercase tracking-wider text-[#4a3961] bg-[#e3d9f0] px-3 py-1 rounded-full mb-2">
              Admin Overview · Dec 2026
            </p>
            <h1 className="text-[24px] sm:text-[28px] font-semibold text-[#18151f]">
              Performance Reports
            </h1>
            <p className="text-[14.5px] text-[#3c314a] mt-1">
              Summary of ticket volumes, resolution speeds, and SLA compliance.
            </p>
          </div>
          <button
            type="button"
            onClick={handlePrint}
            className="h-10 px-5 rounded-lg bg-[#7cc4fa] hover:bg-[#64b5f6] text-[#111827] font-medium text-[14px] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b4d91]"
          >
            Print / Export PDF
          </button>
        </section>

        {/* KPI CARDS */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-5">
            <p className="text-[13px] font-medium text-[#5e4e73]">Tickets This Month</p>
            <p className="text-[28px] font-semibold text-[#18151f] mt-1">110</p>
          </div>
          <div className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-5">
            <p className="text-[13px] font-medium text-[#5e4e73]">Avg Resolution Time</p>
            <p className="text-[28px] font-semibold text-[#18151f] mt-1">3.1 hrs</p>
          </div>
          <div className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-5">
            <p className="text-[13px] font-medium text-[#5e4e73]">SLA Compliance</p>
            <p className="text-[28px] font-semibold text-[#18151f] mt-1">94.8%</p>
          </div>
          <div className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-5">
            <p className="text-[13px] font-medium text-[#5e4e73]">Customer Rating</p>
            <p className="text-[28px] font-semibold text-[#18151f] mt-1">4.7 / 5</p>
          </div>
        </section>

        {/* BREAKDOWN & TEAM TABLE */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* CATEGORY BREAKDOWN */}
          <div className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_8px_28px_rgba(30,20,46,0.07)] p-6 flex flex-col gap-4">
            <h2 className="text-[18px] font-semibold text-[#18151f]">
              Tickets by Category
            </h2>
            <div className="flex flex-col gap-3.5">
              {CATEGORY_BREAKDOWN.map((item) => (
                <div key={item.category} className="flex flex-col gap-1">
                  <div className="flex justify-between text-[13.5px]">
                    <span className="font-medium text-[#18151f]">{item.category}</span>
                    <span className="text-[#4f435e]">
                      {item.count} tickets ({item.percentage}%)
                    </span>
                  </div>
                  <div className="w-full h-3 bg-[#f1eef5] rounded-full overflow-hidden border border-[#e3d9f0]">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TEAM PERFORMANCE TABLE */}
          <div className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_8px_28px_rgba(30,20,46,0.07)] p-6 flex flex-col gap-4">
            <h2 className="text-[18px] font-semibold text-[#18151f]">
              Support Team Performance
            </h2>
            <div className="w-full bg-white rounded-xl border border-[#cfc5db] overflow-auto">
              <table className="w-full border-collapse text-[13.5px] text-[#18151f]">
                <thead className="bg-[#e3d9f0] border-b border-[#cfc5db] text-[#1e142e] font-semibold">
                  <tr>
                    <th scope="col" className="py-2.5 px-3 text-left">Team</th>
                    <th scope="col" className="py-2.5 px-3 text-left">Resolved</th>
                    <th scope="col" className="py-2.5 px-3 text-left">Avg Time</th>
                    <th scope="col" className="py-2.5 px-3 text-left">SLA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e3d9f0]">
                  {TEAM_PERFORMANCE.map((row) => (
                    <tr key={row.team} className="odd:bg-white even:bg-[#f7f3fa]">
                      <td className="py-2.5 px-3 font-medium">{row.team}</td>
                      <td className="py-2.5 px-3">{row.resolved}</td>
                      <td className="py-2.5 px-3">{row.avgTime}</td>
                      <td className="py-2.5 px-3">
                        <span className="inline-block px-2 py-0.5 text-[12px] font-medium rounded-md border bg-emerald-50 text-emerald-950 border-emerald-300">
                          {row.sla}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      {/* --- FOOTER --- */}
      <footer className="relative z-10 w-full max-w-[1160px] bg-white/85 backdrop-blur-md border border-[#e3d9f0] rounded-xl shadow-[0_4px_18px_rgba(30,20,46,0.05)] px-5 py-2 flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#4f435e] shrink-0">
        <span>© 2026 Netheret IT Support Solutions</span>
        <div className="flex items-center gap-4">
          <a href="/privacy-policy" className="hover:text-[#18151f] hover:underline">
            Privacy Policy
          </a>
          <a href="/terms-of-use" className="hover:text-[#18151f] hover:underline">
            Terms of Use
          </a>
        </div>
      </footer>
    </div>
  );
}