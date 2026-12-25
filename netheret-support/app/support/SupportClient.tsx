'use client';

import { useState } from 'react';

type Role = 'customer' | 'admin';
type Priority = 'Low' | 'Medium' | 'High';
type TicketStatus = 'Open' | 'In Progress' | 'Escalated' | 'Resolved';

interface CustomerTicket {
  id: string;
  subject: string;
  category: string;
  priority: Priority;
  status: TicketStatus;
  createdAt: string;
}

const ROLE_LABELS: Record<Role, string> = {
  customer: 'Customer',
  admin: 'Administrator',
};

const INITIAL_TICKETS: CustomerTicket[] = [
  {
    id: '#1042',
    subject: 'Printer shows offline on 2nd floor',
    category: 'Hardware',
    priority: 'High',
    status: 'Open',
    createdAt: '18 Dec 2026',
  },
  {
    id: '#1039',
    subject: 'VPN login error for remote staff',
    category: 'Security',
    priority: 'Medium',
    status: 'In Progress',
    createdAt: '17 Dec 2026',
  },
  {
    id: '#1031',
    subject: 'Outlook email signature setup',
    category: 'Software',
    priority: 'Low',
    status: 'Resolved',
    createdAt: '15 Dec 2026',
  },
];

const PRIORITY_STYLES: Record<Priority, string> = {
  High: 'bg-red-50 text-red-900 border-red-300',
  Medium: 'bg-amber-50 text-amber-900 border-amber-300',
  Low: 'bg-emerald-50 text-emerald-950 border-emerald-300',
};

const STATUS_STYLES: Record<TicketStatus, string> = {
  Open: 'bg-[#f7f3fa] text-[#2a2236] border-[#cfc5db]',
  'In Progress': 'bg-sky-50 text-sky-950 border-sky-300',
  Escalated: 'bg-amber-50 text-amber-900 border-amber-300',
  Resolved: 'bg-emerald-50 text-emerald-950 border-emerald-300',
};

export default function SupportClient({ role }: { role: Role }) {
  const [tickets, setTickets] = useState<CustomerTicket[]>(INITIAL_TICKETS);
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Network');
  const [priority, setPriority] = useState<Priority>('Medium');
  const [description, setDescription] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState('');

  const isAdmin = role === 'admin';
  const homeHref = isAdmin ? '/dashboard' : '/support';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;

    const nextId = `#${1046 + tickets.length}`;
    const newTicket: CustomerTicket = {
      id: nextId,
      subject: subject.trim(),
      category,
      priority,
      status: 'Open',
      createdAt: '18 Dec 2026',
    };

    setTickets((prev) => [newTicket, ...prev]);
    setSubject('');
    setDescription('');
    setSubmittedNotice(`Ticket ${nextId} submitted. Our help desk will review it shortly.`);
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
            {isAdmin && (
              <>
                <a href="/dashboard" className="hover:underline underline-offset-4">
                  Dashboard
                </a>
                <a href="/tickets" className="hover:underline underline-offset-4">
                  Tickets
                </a>
              </>
            )}
            <a
              href="/support"
              aria-current="page"
              className="font-semibold underline underline-offset-4"
            >
              Support
            </a>
            <a href="/knowledge" className="hover:underline underline-offset-4">
              Knowledge Base
            </a>
            {isAdmin && (
              <>
                <a href="/engineer" className="hover:underline underline-offset-4">
                  Field Schedule
                </a>
                <a href="/reports" className="hover:underline underline-offset-4">
                  Reports
                </a>
              </>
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
        className="relative z-10 w-full max-w-[1160px] flex-1 flex flex-col lg:flex-row items-stretch gap-5 my-1"
      >
        {/* LEFT: NEW TICKET FORM */}
        <section className="w-full lg:w-[390px] shrink-0 bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_8px_28px_rgba(30,20,46,0.07)] p-6 flex flex-col gap-4">
          <div>
            <p className="inline-block text-[12px] font-semibold uppercase tracking-wider text-[#4a3961] bg-[#e3d9f0] px-3 py-1 rounded-full mb-2">
              Customer Portal
            </p>
            <h1 className="text-[22px] font-semibold text-[#18151f]">
              Open a Support Ticket
            </h1>
            <p className="text-[13.5px] text-[#3c314a] mt-1">
              Need a quick fix first? Check the{' '}
              <a href="/knowledge" className="underline text-[#4a3961]">
                Knowledge Base
              </a>
              .
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            <div>
              <label htmlFor="ticket-subject" className="block text-[13.5px] font-medium mb-1">
                Issue Subject
              </label>
              <input
                id="ticket-subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (submittedNotice) setSubmittedNotice('');
                }}
                placeholder="e.g. Cannot connect to office Wi-Fi"
                className="w-full h-10 px-3 rounded-lg bg-[#f7f3fa] border border-[#cfc5db] text-[14px] outline-none focus:bg-white focus:border-[#6b4d91] focus:ring-2 focus:ring-[#6b4d91]/30"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="ticket-category" className="block text-[13.5px] font-medium mb-1">
                  Category
                </label>
                <select
                  id="ticket-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-10 px-2.5 rounded-lg bg-[#f7f3fa] border border-[#cfc5db] text-[14px] outline-none focus:bg-white focus:border-[#6b4d91]"
                >
                  <option value="Network">Network</option>
                  <option value="Hardware">Hardware</option>
                  <option value="Software">Software</option>
                  <option value="Security">Security</option>
                </select>
              </div>

              <div>
                <label htmlFor="ticket-priority" className="block text-[13.5px] font-medium mb-1">
                  Priority
                </label>
                <select
                  id="ticket-priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as Priority)}
                  className="w-full h-10 px-2.5 rounded-lg bg-[#f7f3fa] border border-[#cfc5db] text-[14px] outline-none focus:bg-white focus:border-[#6b4d91]"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="ticket-desc" className="block text-[13.5px] font-medium mb-1">
                Description
              </label>
              <textarea
                id="ticket-desc"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what happened and any error messages you saw..."
                className="w-full p-3 rounded-lg bg-[#f7f3fa] border border-[#cfc5db] text-[14px] outline-none resize-none focus:bg-white focus:border-[#6b4d91] focus:ring-2 focus:ring-[#6b4d91]/30"
              />
            </div>

            <button
              type="submit"
              className="w-full h-10 rounded-lg bg-[#7cc4fa] hover:bg-[#64b5f6] text-[#111827] font-medium text-[14.5px] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b4d91]"
            >
              Submit Ticket
            </button>

            {submittedNotice && (
              <p
                role="status"
                className="text-[12.5px] font-medium text-emerald-950 bg-emerald-50 border border-emerald-300 rounded-lg px-3 py-2"
              >
                {submittedNotice}
              </p>
            )}
          </form>
        </section>

        {/* RIGHT: MY TICKETS */}
        <section className="flex-1 min-w-0 bg-white/90 backdrop-blur-md border border-[#e3d9f0] rounded-2xl shadow-[0_8px_28px_rgba(30,20,46,0.07)] p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[20px] font-semibold text-[#18151f]">My Tickets</h2>
            <span className="text-[12.5px] font-medium text-[#4a3961] bg-[#f7f3fa] border border-[#cfc5db] px-3 py-1 rounded-full">
              {tickets.length} Total
            </span>
          </div>

          <div className="w-full flex-1 bg-white rounded-xl border border-[#cfc5db] overflow-auto">
            <table className="w-full min-w-[520px] border-collapse text-[13.5px] text-[#18151f]">
              <thead className="sticky top-0 bg-[#e3d9f0] border-b border-[#cfc5db] text-[#1e142e] font-semibold">
                <tr>
                  <th scope="col" className="py-2.5 px-3 text-left">ID</th>
                  <th scope="col" className="py-2.5 px-3 text-left">Subject</th>
                  <th scope="col" className="py-2.5 px-3 text-left">Category</th>
                  <th scope="col" className="py-2.5 px-3 text-left">Priority</th>
                  <th scope="col" className="py-2.5 px-3 text-left">Status</th>
                  <th scope="col" className="py-2.5 px-3 text-left">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3d9f0]">
                {tickets.map((t) => (
                  <tr key={t.id} className="odd:bg-white even:bg-[#f7f3fa] hover:bg-[#ede6f6]/70">
                    <td className="py-2.5 px-3 font-medium">{t.id}</td>
                    <td className="py-2.5 px-3 text-[#2a2236]">{t.subject}</td>
                    <td className="py-2.5 px-3 text-[#3c314a]">{t.category}</td>
                    <td className="py-2.5 px-3">
                      <span className={`inline-block px-2 py-0.5 text-[12px] font-medium rounded-md border ${PRIORITY_STYLES[t.priority]}`}>
                        {t.priority}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">
                      <span className={`inline-block px-2 py-0.5 text-[12px] font-medium rounded-md border ${STATUS_STYLES[t.status]}`}>
                        {t.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap text-[#4f435e]">{t.createdAt}</td>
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