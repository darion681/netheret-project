'use client';

import { useState } from 'react';

type Role = 'tier1' | 'tier2' | 'tier3' | 'admin';
type Priority = 'Low' | 'Medium' | 'High';
type TicketStatus = 'Open' | 'In Progress' | 'Escalated' | 'Resolved';

interface StaffTicket {
  id: string;
  customer: string;
  issue: string;
  category: string;
  priority: Priority;
  status: TicketStatus;
  assignedTo: string;
}

const ROLE_LABELS: Record<Role, string> = {
  tier1: 'Tier 1 Help Desk',
  tier2: 'Tier 2 Field Engineer',
  tier3: 'Tier 3 Senior Engineer',
  admin: 'Administrator',
};

const INITIAL_TICKETS: StaffTicket[] = [
  {
    id: '#1042',
    customer: 'Acme Ltd',
    issue: 'Printer shows offline on 2nd floor',
    category: 'Hardware',
    priority: 'High',
    status: 'Open',
    assignedTo: 'Tier 1 Queue',
  },
  {
    id: '#1043',
    customer: 'Northgate Co',
    issue: 'Intermittent Wi-Fi drop-outs',
    category: 'Network',
    priority: 'Medium',
    status: 'In Progress',
    assignedTo: 'Alex Carter',
  },
  {
    id: '#1044',
    customer: 'Beacon Health',
    issue: 'VPN login error for remote staff',
    category: 'Security',
    priority: 'High',
    status: 'Escalated',
    assignedTo: 'Tier 3 Senior',
  },
  {
    id: '#1045',
    customer: 'Cedar Legal',
    issue: 'New laptop imaging request',
    category: 'Software',
    priority: 'Low',
    status: 'Open',
    assignedTo: 'Tier 1 Queue',
  },
  {
    id: '#1040',
    customer: 'Harbour Media',
    issue: 'Office switch replacement follow-up',
    category: 'Network',
    priority: 'Medium',
    status: 'Resolved',
    assignedTo: 'Alex Carter',
  },
];

const PRIORITY_STYLES: Record<Priority, string> = {
  High: 'bg-red-50 text-red-900 border-red-300',
  Medium: 'bg-amber-50 text-amber-900 border-amber-300',
  Low: 'bg-emerald-50 text-emerald-950 border-emerald-300',
};

const STATUS_STYLES: Record<TicketStatus, string> = {
  Open: 'bg-[#f7f3fa] text-[#2a2236] border-[#cfc5db]',
  'In Progress': 'bg-sky-50 text-sky-950 border-sky-400/70',
  Escalated: 'bg-amber-50 text-amber-900 border-amber-400/70',
  Resolved: 'bg-emerald-50 text-emerald-950 border-emerald-400/70',
};

export default function TicketsClient({ role }: { role: Role }) {
  const [tickets, setTickets] = useState<StaffTicket[]>(INITIAL_TICKETS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | TicketStatus>('All');

  const canAccessEngineer = role === 'tier2' || role === 'tier3' || role === 'admin';
  const canAccessReports = role === 'admin';

  const filteredTickets = tickets.filter((t) => {
    const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      t.id.toLowerCase().includes(q) ||
      t.customer.toLowerCase().includes(q) ||
      t.issue.toLowerCase().includes(q) ||
      t.assignedTo.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const handleStatusChange = (id: string, status: TicketStatus) => {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  const openCount = tickets.filter((t) => t.status === 'Open').length;
  const escalatedCount = tickets.filter((t) => t.status === 'Escalated').length;
  const resolvedCount = tickets.filter((t) => t.status === 'Resolved').length;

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
            <a
              href="/tickets"
              aria-current="page"
              className="font-semibold underline underline-offset-4"
            >
              Tickets
            </a>
            <a href="/knowledge" className="hover:underline underline-offset-4">
              Knowledge Base
            </a>
            {canAccessEngineer && (
              <a href="/engineer" className="hover:underline underline-offset-4">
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
        {/* SUMMARY STRIP */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-4">
            <p className="text-[13px] font-medium text-[#5e4e73]">Open</p>
            <p className="text-[26px] font-semibold text-[#18151f]">{openCount}</p>
          </div>
          <div className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-4">
            <p className="text-[13px] font-medium text-[#5e4e73]">Escalated</p>
            <p className="text-[26px] font-semibold text-[#18151f]">{escalatedCount}</p>
          </div>
          <div className="bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_6px_22px_rgba(30,20,46,0.06)] p-4">
            <p className="text-[13px] font-medium text-[#5e4e73]">Resolved</p>
            <p className="text-[26px] font-semibold text-[#18151f]">{resolvedCount}</p>
          </div>
        </section>

        {/* TICKET QUEUE TABLE */}
        <section className="w-full flex-1 bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_8px_28px_rgba(30,20,46,0.07)] p-5 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-[22px] font-semibold text-[#18151f]">
              Staff Ticket Queue
            </h1>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-[220px] h-9 bg-[#f7f3fa] border border-[#cfc5db] rounded-full flex items-center px-3 focus-within:ring-2 focus-within:ring-[#6b4d91]/40 focus-within:bg-white">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tickets..."
                  aria-label="Search staff ticket queue"
                  className="w-full bg-transparent border-none outline-none text-[13.5px] placeholder:text-[#6e6080] pr-5"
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

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'All' | TicketStatus)}
                aria-label="Filter tickets by status"
                className="h-9 px-3 rounded-lg bg-[#f7f3fa] border border-[#cfc5db] text-[13px] outline-none focus:ring-2 focus:ring-[#6b4d91]"
              >
                <option value="All">All Statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Escalated">Escalated</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>

          <div className="w-full flex-1 bg-white rounded-xl border border-[#cfc5db] overflow-auto">
            <table className="w-full min-w-[640px] border-collapse text-[13.5px] text-[#18151f]">
              <thead className="sticky top-0 bg-[#e3d9f0] border-b border-[#cfc5db] text-[#1e142e] font-semibold">
                <tr>
                  <th scope="col" className="py-2.5 px-3 text-left">ID</th>
                  <th scope="col" className="py-2.5 px-3 text-left">Customer</th>
                  <th scope="col" className="py-2.5 px-3 text-left">Issue</th>
                  <th scope="col" className="py-2.5 px-3 text-left">Priority</th>
                  <th scope="col" className="py-2.5 px-3 text-left">Assigned To</th>
                  <th scope="col" className="py-2.5 px-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3d9f0]">
                {filteredTickets.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-[#4f435e]">
                      No matching tickets found.
                    </td>
                  </tr>
                ) : (
                  filteredTickets.map((t) => (
                    <tr key={t.id} className="odd:bg-white even:bg-[#f7f3fa] hover:bg-[#ede6f6]/70">
                      <td className="py-2.5 px-3 font-medium">{t.id}</td>
                      <td className="py-2.5 px-3 text-[#2a2236]">{t.customer}</td>
                      <td className="py-2.5 px-3 text-[#3c314a]">{t.issue}</td>
                      <td className="py-2.5 px-3">
                        <span className={`inline-block px-2 py-0.5 text-[12px] font-medium rounded-md border ${PRIORITY_STYLES[t.priority]}`}>
                          {t.priority}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-[#3c314a]">{t.assignedTo}</td>
                      <td className="py-2 px-3">
                        <select
                          value={t.status}
                          onChange={(e) => handleStatusChange(t.id, e.target.value as TicketStatus)}
                          aria-label={`Status for ticket ${t.id}`}
                          className={`h-8 px-2.5 rounded-lg border text-[13px] outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-[#6b4d91] ${STATUS_STYLES[t.status]}`}
                        >
                          <option value="Open">Open</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Escalated">Escalated</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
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