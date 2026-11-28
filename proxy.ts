// Next.js 16 renamed middleware.ts to proxy.ts. It runs before a matching
// request reaches the page and uses the `authorized` callback in
// auth.config.ts to send signed-out visitors to /login.
import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

const { auth } = NextAuth(authConfig);

export default auth;

export const config = {
  // Only run on the protected pages and the login page.
  matcher: ['/meetings/new', '/meetings/:id/edit', '/login'],
};
