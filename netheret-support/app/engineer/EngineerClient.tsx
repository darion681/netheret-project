'use client';

import { useState } from 'react';

type Role = 'tier2' | 'tier3' | 'admin';
type JobStatus = 'Not Started' | 'In Progress' | 'Completed';

interface ScheduleJob {
  time: string;
  jobId: string;
  customer: string;
  issue: string;
  status: JobStatus;
}

const ROLE_LABELS: Record<Role, string> = {
  tier2: 'Tier 2 Field Engineer',
  tier3: 'Tier 3 Senior Engineer',
  admin: 'Administrator',
};

const ROLE_NAMES: Record<Role, string> = {
  tier2: 'Alex Carter',
  tier3: 'Jordan Blake',
  admin: 'Portal Admin',
};

const INITIAL_JOBS: ScheduleJob[] = [
  {
    time: '9:30 AM - 10:30 AM',
    jobId: '#1001',
    customer: 'Acme Ltd',
    issue: 'Printer offline',
    status: 'Not Started',
  },
  {
    time: '9:30 AM - 10:30 AM',
    jobId: '#1002',
    customer: 'Northgate Co',
    issue: 'Wi-Fi drop-outs',
    status: 'In Progress',
  },
  {
    time: '11:00 AM - 1:00 PM',
    jobId: '#1003',
    customer: 'Beacon Health',
    issue: 'Switch replacement',
    status: 'Not Started',
  },
  {
    time: '2:00 PM - 3:30 PM',
    jobId: '#1004',
    customer: 'Harbour Media',
    issue: 'VPN login error',
    status: 'In Progress',
  },
  {
    time: '2:00 PM - 3:30 PM',
    jobId: '#1005',
    customer: 'Cedar Legal',
    issue: 'Laptop imaging',
    status: 'In Progress',
  },
  {
    time: '4:00 PM - 5:00 PM',
    jobId: '#1006',
    customer: 'Acme ITS',
    issue: 'Cable check',
    status: 'Completed',
  },
];

const STATUS_STYLES: Record<JobStatus, string> = {
  'Not Started': 'bg-[#f7f3fa] text-[#2a2236] border-[#cfc5db]',
  'In Progress': 'bg-sky-50 text-sky-950 border-sky-400/70',
  Completed: 'bg-emerald-50 text-emerald-950 border-emerald-400/70',
};

export default function EngineerClient({ role }: { role: Role }) {
  const [jobs, setJobs] = useState<ScheduleJob[]>(INITIAL_JOBS);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'not-started'>('all');
  const [isOffline, setIsOffline] = useState(false);
  const [lastSynced, setLastSynced] = useState('Not synced yet');

  // Assign New Dispatch modal state
  const [showDispatchModal, setShowDispatchModal] = useState(false);
  const [newTime, setNewTime] = useState('5:00 PM - 6:00 PM');
  const [newCustomer, setNewCustomer] = useState('');
  const [newIssue, setNewIssue] = useState('');

  const isAdmin = role === 'admin';

  const filteredJobs = jobs.filter((job) => {
    const matchesFilter = filterMode === 'all' || job.status === 'Not Started';
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      job.jobId.toLowerCase().includes(q) ||
      job.customer.toLowerCase().includes(q) ||
      job.issue.toLowerCase().includes(q) ||
      job.status.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  const handleSync = () => {
    const now = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    setIsOffline(false);
    setLastSynced(`Synced at ${now}`);
  };

  const handleStatusChange = (jobId: string, newStatus: JobStatus) => {
    setJobs((prev) =>
      prev.map((job) =>
        job.jobId === jobId ? { ...job, status: newStatus } : job
      )
    );
  };

  const handleAddDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustomer.trim() || !newIssue.trim()) return;

    const nextNumber = 1001 + jobs.length;
    setJobs((prev) => [
      ...prev,
      {
        time: newTime.trim() || 'TBD',
        jobId: `#${nextNumber}`,
        customer: newCustomer.trim(),
        issue: newIssue.trim(),
        status: 'Not Started',
      },
    ]);
    setNewCustomer('');
    setNewIssue('');
    setShowDispatchModal(false);
  };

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
            <a href="/dashboard" className="hover:underline underline-offset-4">
              Dashboard
            </a>
            <a href="/tickets" className="hover:underline underline-offset-4">
              Tickets
            </a>
            {isAdmin && (
              <a href="/support" className="hover:underline underline-offset-4">
                Support
              </a>
            )}
            <a
              href="/knowledge"
              className="hover:underline underline-offset-4"
            >
              Knowledge Base
            </a>
            <a
              href="/engineer"
              aria-current="page"
              className="font-semibold underline underline-offset-4"
            >
              Field Schedule
            </a>
            {isAdmin && (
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
        className="relative z-10 w-full max-w-[1160px] flex-1 flex flex-col lg:flex-row items-stretch justify-center gap-5 min-h-0 my-1"
      >
        {/* LEFT CARD: Engineer Field Schedule */}
        <section className="flex-1 min-w-0 bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_8px_28px_rgba(30,20,46,0.07)] p-5 flex flex-col">
          {/* Title + inline search & filter bar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3.5">
            <h1 className="text-[22px] font-semibold text-[#18151f]">
              Engineer Field Schedule
            </h1>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-[210px] h-9 bg-[#f7f3fa] border border-[#cfc5db] rounded-full flex items-center px-3 focus-within:ring-2 focus-within:ring-[#6b4d91]/40 focus-within:border-[#6b4d91] focus-within:bg-white transition-colors">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search jobs..."
                  aria-label="Search engineer field schedule"
                  className="w-full bg-transparent border-none outline-none text-[13.5px] text-[#18151f] placeholder:text-[#6e6080] pr-5"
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

              <div className="flex items-center bg-[#f7f3fa] border border-[#cfc5db] p-0.5 rounded-lg">
                <button
                  type="button"
                  onClick={() => setFilterMode('not-started')}
                  className={`h-8 px-3 rounded-md text-[13px] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#6b4d91] ${
                    filterMode === 'not-started'
                      ? 'bg-[#7cc4fa] hover:bg-[#64b5f6] text-[#111827] font-medium shadow-xs'
                      : 'text-[#2a2236] hover:bg-[#ede6f6]'
                  }`}
                >
                  Not Started
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode('all')}
                  className={`h-8 px-3 rounded-md text-[13px] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#6b4d91] ${
                    filterMode === 'all'
                      ? 'bg-[#7cc4fa] hover:bg-[#64b5f6] text-[#111827] font-medium shadow-xs'
                      : 'text-[#2a2236] hover:bg-[#ede6f6]'
                  }`}
                >
                  All Jobs
                </button>
              </div>
            </div>
          </div>

          {/* High-Contrast Light Table Container */}
          <div className="w-full flex-1 bg-white rounded-xl border border-[#cfc5db] overflow-auto">
            <table className="w-full min-w-[540px] border-collapse text-[13.5px] text-[#18151f]">
              <thead className="sticky top-0 bg-[#e3d9f0] border-b border-[#cfc5db] text-[#1e142e] font-semibold">
                <tr>
                  <th scope="col" className="py-2.5 px-3 text-left">
                    Time
                  </th>
                  <th scope="col" className="py-2.5 px-3 text-left">
                    JobID
                  </th>
                  <th scope="col" className="py-2.5 px-3 text-left">
                    Customer
                  </th>
                  <th scope="col" className="py-2.5 px-3 text-left">
                    Issue
                  </th>
                  <th scope="col" className="py-2.5 px-3 text-left">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3d9f0]">
                {filteredJobs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-10 text-center text-[#4f435e]"
                    >
                      No matching jobs found.
                    </td>
                  </tr>
                ) : (
                  filteredJobs.map((job) => (
                    <tr
                      key={job.jobId}
                      className="odd:bg-white even:bg-[#f7f3fa] hover:bg-[#ede6f6]/70 transition-colors"
                    >
                      <td className="py-2.5 px-3 whitespace-nowrap text-[#2a2236]">
                        {job.time}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-[#18151f]">
                        {job.jobId}
                      </td>
                      <td className="py-2.5 px-3 text-[#2a2236]">
                        {job.customer}
                      </td>
                      <td className="py-2.5 px-3 text-[#3c314a]">
                        {job.issue}
                      </td>
                      <td className="py-2 px-3">
                        <select
                          value={job.status}
                          onChange={(e) =>
                            handleStatusChange(
                              job.jobId,
                              e.target.value as JobStatus
                            )
                          }
                          aria-label={`Status for job ${job.jobId}`}
                          className={`h-8 px-2.5 rounded-lg border text-[13px] outline-none focus-visible:ring-2 focus-visible:ring-[#6b4d91] cursor-pointer transition-colors ${STATUS_STYLES[job.status]}`}
                        >
                          <option value="Not Started">Not Started</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* RIGHT SIDEBAR: Engineer Details & PWA */}
        <aside className="w-full lg:w-[300px] shrink-0 bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_8px_28px_rgba(30,20,46,0.07)] p-5 flex flex-col gap-3.5">
          <h2 className="text-[19px] font-semibold text-[#18151f] text-center">
            Engineer Details & PWA
          </h2>

          {/* Active User Card */}
          <div className="bg-[#f7f3fa] border border-[#cfc5db] rounded-xl p-3.5">
            <h3 className="text-[14px] font-medium text-[#18151f] mb-2">
              Active User
            </h3>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white border border-[#cfc5db] flex items-center justify-center shrink-0">
                <svg
                  className="w-5 h-5 text-[#4a3961]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
              </div>
              <div className="text-[13.5px] leading-snug">
                <p className="font-medium text-[#18151f]">{ROLE_NAMES[role]}</p>
                <p className="text-[#5e4e73] text-[12px]">
                  {ROLE_LABELS[role]}
                </p>
              </div>
            </div>
          </div>

          {/* PWA Status */}
          <div className="bg-[#f7f3fa] border border-[#cfc5db] rounded-xl p-3.5 flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-[14px] font-medium text-[#18151f]">
                PWA Status
              </h3>
              <span className="text-[11px] text-[#6e6080]">{lastSynced}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIsOffline((prev) => !prev)}
                className={`h-9 rounded-lg text-[13px] cursor-pointer border transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#6b4d91] ${
                  isOffline
                    ? 'bg-amber-50 border-amber-300 text-amber-900 font-medium'
                    : 'bg-emerald-50 border-emerald-300 text-emerald-950 font-medium'
                }`}
              >
                {isOffline ? 'Offline' : 'Online'}
              </button>
              <button
                type="button"
                onClick={handleSync}
                className="h-9 rounded-lg bg-[#7cc4fa] hover:bg-[#64b5f6] text-[#111827] font-medium text-[13px] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#6b4d91]"
              >
                Sync
              </button>
            </div>
          </div>

          {/* Assign New Dispatch */}
          <div className="bg-[#f7f3fa] border border-[#cfc5db] rounded-xl p-3.5 flex flex-col items-center gap-2.5">
            <h3 className="text-[14px] font-medium text-[#18151f]">
              Assign New Dispatch
            </h3>
            <button
              type="button"
              onClick={() => setShowDispatchModal(true)}
              className="w-full h-9 rounded-lg bg-[#7cc4fa] hover:bg-[#64b5f6] text-[#111827] font-medium text-[13.5px] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b4d91]"
            >
              Assign
            </button>
          </div>
        </aside>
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

      {/* --- ASSIGN NEW DISPATCH MODAL --- */}
      {showDispatchModal && (
        <div className="fixed inset-0 z-50 bg-[#18151f]/40 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dispatch-modal-title"
            className="w-full max-w-[380px] bg-white rounded-2xl shadow-2xl border border-[#e3d9f0] p-5 text-[#18151f]"
          >
            <h3
              id="dispatch-modal-title"
              className="text-[18px] font-medium mb-3.5"
            >
              Assign New Dispatch
            </h3>
            <form onSubmit={handleAddDispatch} className="flex flex-col gap-3">
              <div>
                <label
                  htmlFor="dispatch-time"
                  className="block text-[13px] font-medium mb-1"
                >
                  Time Slot
                </label>
                <input
                  id="dispatch-time"
                  type="text"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-[#f7f3fa] border border-[#cfc5db] text-[14px] text-[#18151f] outline-none focus:bg-white focus:border-[#6b4d91] focus:ring-2 focus:ring-[#6b4d91]/30"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="dispatch-customer"
                  className="block text-[13px] font-medium mb-1"
                >
                  Customer Name
                </label>
                <input
                  id="dispatch-customer"
                  type="text"
                  value={newCustomer}
                  onChange={(e) => setNewCustomer(e.target.value)}
                  placeholder="e.g. Acme Ltd"
                  className="w-full h-9 px-3 rounded-lg bg-[#f7f3fa] border border-[#cfc5db] text-[14px] text-[#18151f] placeholder:text-[#6e6080] outline-none focus:bg-white focus:border-[#6b4d91] focus:ring-2 focus:ring-[#6b4d91]/30"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="dispatch-issue"
                  className="block text-[13px] font-medium mb-1"
                >
                  Issue Summary
                </label>
                <input
                  id="dispatch-issue"
                  type="text"
                  value={newIssue}
                  onChange={(e) => setNewIssue(e.target.value)}
                  placeholder="e.g. Router replacement"
                  className="w-full h-9 px-3 rounded-lg bg-[#f7f3fa] border border-[#cfc5db] text-[14px] text-[#18151f] placeholder:text-[#6e6080] outline-none focus:bg-white focus:border-[#6b4d91] focus:ring-2 focus:ring-[#6b4d91]/30"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setShowDispatchModal(false)}
                  className="px-4 h-9 rounded-lg bg-[#f7f3fa] hover:bg-[#ede6f6] border border-[#cfc5db] text-[#1e142e] text-[13.5px] cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 h-9 rounded-lg bg-[#7cc4fa] hover:bg-[#64b5f6] text-[#111827] font-medium text-[13.5px] cursor-pointer transition-colors"
                >
                  Add Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}