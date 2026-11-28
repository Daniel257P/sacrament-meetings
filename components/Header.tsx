import { Suspense } from 'react';
import Link from 'next/link';
import { io } from 'next/cache';
import { connection } from 'next/server';
import NavLinks, { NavLinksList } from './NavLinks';
import SignOutButton from './SignOutButton';
import { auth } from '@/auth';
import { WARD_NAME, formatToday } from '@/lib/format';
import type { NavItem } from '@/lib/types';

const mainLinks: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/meetings', label: 'Meetings' },
];

// The date changes every day, so it is rendered per request (await io())
// instead of being frozen into the prerendered page at build time.
async function CurrentDate() {
  await io();
  const now = new Date();
  return <time dateTime={now.toISOString()}>{formatToday(now)}</time>;
}

// Shows "Sign In" for visitors, or the user's name and a Sign Out button.
async function AuthStatus() {
  // The session belongs to the incoming request, and auth() uses random
  // values internally, so render this only at request time, never during
  // prerendering.
  await connection();
  const session = await auth();

  if (!session?.user) {
    return (
      <Link
        href="/login"
        className="no-print rounded-md px-3 py-2 text-sm font-medium hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
      >
        Sign In
      </Link>
    );
  }

  return (
    <div className="no-print flex items-center gap-2 text-sm">
      <span>Signed in as {session.user.name ?? session.user.email}</span>
      <SignOutButton />
    </div>
  );
}

export default function Header() {
  return (
    <header className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/"
            className="font-serif text-2xl font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
          >
            {WARD_NAME}
          </Link>
          <p className="text-sm text-primary-foreground/85">
            <Suspense fallback={<span>&nbsp;</span>}>
              <CurrentDate />
            </Suspense>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {/* usePathname suspends on dynamic routes like /meetings/[id], so the
              un-highlighted list is shown until the path is known. */}
          <Suspense fallback={<NavLinksList links={mainLinks} label="Main" activeHref={null} />}>
            <NavLinks links={mainLinks} label="Main" />
          </Suspense>
          {/* Reading the session cookie happens per request, so it streams in. */}
          <Suspense fallback={null}>
            <AuthStatus />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
