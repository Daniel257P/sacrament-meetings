import { Suspense } from "react";
import type { Metadata } from "next";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Bishopric members sign in to manage the sacrament meeting schedule.",
  robots: { index: false, follow: false },
};

type SearchParams = PageProps<"/login">["searchParams"];

/**
 * Keeps only the path of callbackUrl (e.g. "/meetings/new"), so a crafted
 * link can never send the user to another website after signing in.
 */
function safeRedirectPath(value: string | string[] | undefined): string {
  if (typeof value !== "string" || value === "") return "/meetings";
  try {
    const url = new URL(value, "http://localhost");
    return `${url.pathname}${url.search}`;
  } catch {
    return "/meetings";
  }
}

// Reads ?callbackUrl= (added by the proxy when it redirects here).
async function LoginFormWithRedirect({ searchParams }: { searchParams: SearchParams }) {
  const { callbackUrl } = await searchParams;
  return <LoginForm redirectTo={safeRedirectPath(callbackUrl)} />;
}

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="font-serif text-3xl font-bold">Sign In</h1>
        <p className="text-muted">
          Bishopric members can sign in to create, edit, and delete meetings.
        </p>
      </div>
      <Suspense fallback={<p role="status">Loading…</p>}>
        <LoginFormWithRedirect searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
