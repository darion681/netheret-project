import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import EngineerClient from './EngineerClient';

type Role = 'tier1' | 'tier2' | 'tier3' | 'admin' | 'customer';

export default async function EngineerPage() {
  const cookieStore = await cookies();
  const role = cookieStore.get('netheret_role')?.value as Role | undefined;

  if (!role) {
    redirect('/login');
  }

  if (role === 'customer') {
    redirect('/support');
  }

  if (role === 'tier1') {
    redirect('/dashboard');
  }

  return <EngineerClient role={role} />;
}