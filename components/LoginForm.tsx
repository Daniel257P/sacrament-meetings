'use client';

import { useActionState } from 'react';
import { authenticate } from '@/lib/actions';

interface LoginFormProps {
  /** Page to open after a successful sign-in, e.g. "/meetings/new". */
  redirectTo: string;
}

const inputClass = 'w-full rounded-md border border-border bg-background px-3 py-2';

export default function LoginForm({ redirectTo }: LoginFormProps) {
  const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-describedby="login-error"
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="password" className="text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={6}
          aria-describedby="login-error"
          className={inputClass}
        />
      </div>

      <input type="hidden" name="redirectTo" value={redirectTo} />

      <button
        type="submit"
        disabled={isPending}
        className="rounded-md bg-primary px-5 py-2 font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {isPending ? 'Signing in…' : 'Sign In'}
      </button>

      <div id="login-error" aria-live="polite" aria-atomic="true">
        {errorMessage && (
          <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
            {errorMessage}
          </p>
        )}
      </div>
    </form>
  );
}
