import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import SupportClient from './SupportClient';

type Role = 'tier1' | 'tier2' | 'tier3' | 'admin' | 'customer';

export default async function SupportPage() {
  const cookieStore = await cookies();
  const role = cookieStore.get('netheret_role')?.value as Role | undefined;

  if (!role) {
    redirect('/login');
  }

  if (role !== 'customer' && role !== 'admin') {
    redirect('/dashboard');
  }

  return <SupportClient role={role} />;
}