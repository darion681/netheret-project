'use client';

import { useState } from 'react';

type JobStatus = 'Not Started' | 'In Progress' | 'Completed';

interface ScheduleJob {
  time: string;
  jobId: string;
  customer: string;
  issue: string;
  status: JobStatus;
}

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
  'Not Started': 'bg-[#f1f5f9] text-[#0f172a] border-[#94a3b8]',
  'In Progress': 'bg-sky-50 text-sky-950 border-sky-400/70',
  Completed: 'bg-emerald-50 text-emerald-950 border-emerald-400/70',
};

export default function EngineerPage() {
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
    <div className="min-h-screen w-full relative overflow-x-hidden flex flex-col items-center justify-between px-4 py-4 gap-4 bg-[#e8edf3] font-sans text-[#1a1a1a]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-2 focus:outline-[#b45309]"
      >
        Skip to main content
      </a>

      {/* Soft glass background gradient */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-gradient-to-b from-[#edf1f7] via-[#dde4ee] to-[#c4d0e0] pointer-events-none z-0"
      />

      {/* --- NAVBAR --- */}
      <header className="relative z-10 w-full max-w-[1160px] bg-white/90 backdrop-blur-md border border-white/80 rounded-2xl shadow-[0_6px_22px_rgba(0,0,0,0.08)] px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex flex-wrap items-center gap-6">
          <a
            href="/"
            aria-label="Netheret Home"
            className="w-10 h-10 rounded-lg border border-dashed border-gray-400 bg-gray-100 flex items-center justify-center text-[10px] text-gray-500 shrink-0 hover:bg-gray-200/70 transition-colors"
          >
            Logo
          </a>

          <nav
            aria-label="Main navigation"
            className="flex flex-wrap items-center gap-5 text-[15px] text-black"
          >
            <a href="/dashboard" className="hover:underline underline-offset-4">
              Dashboard
            </a>
            <a href="/tickets" className="hover:underline underline-offset-4">
              Tickets
            </a>
            <a href="/knowledge-base" className="hover:underline underline-offset-4">
              Knowledge Base
            </a>
            <a href="/reports" className="hover:underline underline-offset-4">
              Reports
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-2 text-[14px] text-black bg-[#f0f2f5] border border-gray-200/90 px-3 py-1.5 rounded-full shrink-0">
          <svg
            className="w-4 h-4 text-gray-700"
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
          <span>User Name</span>
        </div>
      </header>

      {/* --- MAIN CONTENT --- */}
      <main
        id="main-content"
        className="relative z-10 w-full max-w-[1160px] flex-1 flex flex-col lg:flex-row items-stretch justify-center gap-5 min-h-0"
      >
        {/* LEFT CARD: Engineer Field Schedule */}
        <section className="flex-1 min-w-0 bg-white/90 backdrop-blur-md border border-white/80 rounded-2xl shadow-[0_8px_28px_rgba(0,0,0,0.09)] p-5 flex flex-col">
          {/* Title + inline search & filter bar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3.5">
            <h1 className="text-[22px] font-medium text-black">
              Engineer Field Schedule
            </h1>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-[210px] h-9 bg-[#f0f2f5] border border-gray-200/90 rounded-full flex items-center px-3 focus-within:ring-2 focus-within:ring-[#7cc4fa] focus-within:bg-white transition-colors">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search jobs.."
                  aria-label="Search engineer field schedule"
                  className="w-full bg-transparent border-none outline-none text-[13.5px] text-black placeholder:text-gray-500 pr-5"
                />
                <svg
                  className="w-4 h-4 text-gray-500 shrink-0"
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

              <div className="flex items-center bg-[#f0f2f5] border border-gray-200/90 p-0.5 rounded-lg">
                <button
                  type="button"
                  onClick={() => setFilterMode('not-started')}
                  className={`h-8 px-3 rounded-md text-[13px] text-black cursor-pointer transition-colors ${
                    filterMode === 'not-started'
                      ? 'bg-[#7cc4fa] font-medium shadow-xs'
                      : 'hover:bg-white/70'
                  }`}
                >
                  Not Started
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode('all')}
                  className={`h-8 px-3 rounded-md text-[13px] text-black cursor-pointer transition-colors ${
                    filterMode === 'all'
                      ? 'bg-[#7cc4fa] font-medium shadow-xs'
                      : 'hover:bg-white/70'
                  }`}
                >
                  All Jobs
                </button>
              </div>
            </div>
          </div>

          {/* High-Contrast Light Table Container */}
          <div className="w-full flex-1 bg-white rounded-xl border border-[#b8c6d8] overflow-auto">
            <table className="w-full min-w-[540px] border-collapse text-[13.5px] text-[#111827]">
              <thead className="sticky top-0 bg-[#d8e3f0] border-b border-[#b8c6d8] text-[#0f172a] font-semibold">
                <tr>
                  <th className="py-2.5 px-3 text-left">Time</th>
                  <th className="py-2.5 px-3 text-left">JobID</th>
                  <th className="py-2.5 px-3 text-left">Customer</th>
                  <th className="py-2.5 px-3 text-left">Issue</th>
                  <th className="py-2.5 px-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d5dfeb]">
                {filteredJobs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-[#475569]">
                      No matching jobs found.
                    </td>
                  </tr>
                ) : (
                  filteredJobs.map((job) => (
                    <tr
                      key={job.jobId}
                      className="odd:bg-white even:bg-[#f1f5fa] hover:bg-[#e5eef8] transition-colors"
                    >
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        {job.time}
                      </td>
                      <td className="py-2.5 px-3 font-medium">{job.jobId}</td>
                      <td className="py-2.5 px-3">{job.customer}</td>
                      <td className="py-2.5 px-3">{job.issue}</td>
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
                          className={`h-8 px-2.5 rounded-lg border text-[13px] outline-none focus-visible:ring-2 focus-visible:ring-[#0056b3] cursor-pointer transition-colors ${STATUS_STYLES[job.status]}`}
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
        <aside className="w-full lg:w-[300px] shrink-0 bg-white/90 backdrop-blur-md border border-white/80 rounded-2xl shadow-[0_8px_28px_rgba(0,0,0,0.09)] p-5 flex flex-col gap-3.5">
          <h2 className="text-[20px] font-medium text-black text-center">
            Engineer Details & PWA
          </h2>

          {/* Engineer Card */}
          <div className="bg-[#f8f9fb] border border-gray-200 rounded-xl p-3.5">
            <h3 className="text-[14px] font-medium text-black mb-2">
              Engineer Card
            </h3>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center shrink-0">
                <svg
                  className="w-5 h-5 text-black"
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
                <p className="font-medium text-black">Alex Carter</p>
                <p className="text-gray-600 text-[12px]">Tier 2 / Field Ops</p>
              </div>
            </div>
          </div>

          {/* PWA Status */}
          <div className="bg-[#f8f9fb] border border-gray-200 rounded-xl p-3.5 flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-[14px] font-medium text-black">PWA Status</h3>
              <span className="text-[11px] text-gray-500">{lastSynced}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIsOffline((prev) => !prev)}
                className={`h-9 rounded-lg text-[13px] cursor-pointer border transition-colors ${
                  isOffline
                    ? 'bg-amber-50 border-amber-300 text-amber-900 font-medium'
                    : 'bg-emerald-50 border-emerald-300 text-emerald-900 font-medium'
                }`}
              >
                {isOffline ? 'Offline' : 'Online'}
              </button>
              <button
                type="button"
                onClick={handleSync}
                className="h-9 rounded-lg bg-[#7cc4fa] hover:bg-[#64b5f6] text-black font-medium text-[13px] cursor-pointer transition-colors"
              >
                Sync
              </button>
            </div>
          </div>

          {/* Assign New Dispatch */}
          <div className="bg-[#f8f9fb] border border-gray-200 rounded-xl p-3.5 flex flex-col items-center gap-2.5">
            <h3 className="text-[14px] font-medium text-black">
              Assign New Dispatch
            </h3>
            <button
              type="button"
              onClick={() => setShowDispatchModal(true)}
              className="w-full h-9 rounded-lg bg-[#7cc4fa] hover:bg-[#64b5f6] text-black font-medium text-[13.5px] cursor-pointer transition-colors"
            >
              Assign
            </button>
          </div>
        </aside>
      </main>

      {/* --- FOOTER --- */}
      <footer className="relative z-10 w-full max-w-[1160px] bg-white/85 backdrop-blur-md border border-white/80 rounded-xl shadow-[0_4px_18px_rgba(0,0,0,0.07)] px-5 py-2 flex flex-wrap items-center justify-between gap-2 text-[13px] text-gray-700 shrink-0">
        <span>© 2026 Netheret IT Support Solutions</span>
        <div className="flex items-center gap-4">
          <a href="/privacy-policy" className="hover:text-black hover:underline">
            Privacy Policy
          </a>
          <a href="/terms-of-use" className="hover:text-black hover:underline">
            Terms of Use
          </a>
        </div>
      </footer>

      {/* --- ASSIGN NEW DISPATCH MODAL --- */}
      {showDispatchModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dispatch-modal-title"
            className="w-full max-w-[380px] bg-white rounded-2xl shadow-2xl border border-gray-200 p-5 text-black"
          >
            <h3 id="dispatch-modal-title" className="text-[18px] font-medium mb-3.5">
              Assign New Dispatch
            </h3>
            <form onSubmit={handleAddDispatch} className="flex flex-col gap-3">
              <div>
                <label className="block text-[13px] font-medium mb-1">
                  Time Slot
                </label>
                <input
                  type="text"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-[#f2f4f7] border border-gray-300 text-[14px] outline-none focus:border-[#0056b3]"
                  required
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium mb-1">
                  Customer Name
                </label>
                <input
                  type="text"
                  value={newCustomer}
                  onChange={(e) => setNewCustomer(e.target.value)}
                  placeholder="e.g. Acme Ltd"
                  className="w-full h-9 px-3 rounded-lg bg-[#f2f4f7] border border-gray-300 text-[14px] outline-none focus:border-[#0056b3]"
                  required
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium mb-1">
                  Issue Summary
                </label>
                <input
                  type="text"
                  value={newIssue}
                  onChange={(e) => setNewIssue(e.target.value)}
                  placeholder="e.g. Router replacement"
                  className="w-full h-9 px-3 rounded-lg bg-[#f2f4f7] border border-gray-300 text-[14px] outline-none focus:border-[#0056b3]"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setShowDispatchModal(false)}
                  className="px-4 h-9 rounded-lg bg-[#f0f2f5] hover:bg-[#e2e6ec] text-black text-[13.5px] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 h-9 rounded-lg bg-[#7cc4fa] hover:bg-[#64b5f6] text-black font-medium text-[13.5px] cursor-pointer"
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