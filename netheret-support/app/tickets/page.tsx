import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import TicketsClient from './TicketsClient';

type Role = 'tier1' | 'tier2' | 'tier3' | 'admin' | 'customer';

export default async function TicketsPage() {
  const cookieStore = await cookies();
  const role = cookieStore.get('netheret_role')?.value as Role | undefined;

  if (!role) {
    redirect('/login');
  }

  if (role === 'customer') {
    redirect('/support');
  }

  return <TicketsClient role={role} />;
}