import { redirect } from 'next/navigation';

export default function Home() {
  // ✅ Redirige automáticamente a /arsenales/login
  redirect('/arsenales/login');
  return null;
}
