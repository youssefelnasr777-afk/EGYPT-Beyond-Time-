import { redirect } from 'next/navigation';
import { getSession } from '@/lib/server/auth';
import { LoginForm } from './LoginForm';

export default async function LoginPage() {
  if (await getSession()) redirect('/admin');
  return (
    <main className="pattern flex min-h-screen items-center justify-center p-5">
      <div className="card w-full max-w-md p-8">
        <p className="font-[Cinzel] text-xl font-bold" dir="ltr"><span className="gold-text">EGYPT</span> – Beyond Time</p>
        <h1 className="mt-2 text-2xl">تسجيل دخول المسؤولين</h1>
        <p className="mt-1 text-sm text-papyrus/60">Admin sign in</p>
        <div className="mt-6"><LoginForm /></div>
      </div>
    </main>
  );
}
