'use client';
import { useActionState } from 'react';
import { login } from '../actions';
import { Notice, keepValues } from '../forms';

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form onSubmit={keepValues(action)} className="space-y-4">
      <Notice state={state} />
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm">البريد الإلكتروني — Email</label>
        <input id="email" name="email" type="email" autoComplete="username" required dir="ltr" className="field" />
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm">كلمة المرور — Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required dir="ltr" className="field" />
      </div>
      <button type="submit" disabled={pending} className="btn btn-gold w-full">{pending ? '...' : 'دخول — Sign in'}</button>
    </form>
  );
}
