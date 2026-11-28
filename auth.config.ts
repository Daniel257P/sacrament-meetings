import type { NextAuthConfig } from 'next-auth';

// Meeting management pages that only signed-in bishopric members can open:
// /meetings/new and /meetings/[id]/edit (the (admin) route group).
function isProtectedPath(pathname: string): boolean {
  return pathname === '/meetings/new' || /^\/meetings\/[^/]+\/edit\/?$/.test(pathname);
}

// Kept separate from auth.ts so proxy.ts can import it without the
// database and bcrypt code used to check passwords.
export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;

      if (isProtectedPath(nextUrl.pathname)) {
        // false sends the visitor to /login?callbackUrl=<the page they wanted>
        return isLoggedIn;
      }

      // A signed-in user has no reason to see the login page.
      if (isLoggedIn && nextUrl.pathname === '/login') {
        return Response.redirect(new URL('/meetings', nextUrl));
      }

      return true;
    },
  },
  providers: [], // Added in auth.ts
} satisfies NextAuthConfig;
