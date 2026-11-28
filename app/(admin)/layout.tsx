import type { Metadata } from "next";

// Leader pages are only for signed-in users, so keep them out of search results.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// Layout for leader-facing pages (create and edit meetings).
// proxy.ts redirects signed-out visitors from these routes to /login.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <p className="rounded-md bg-surface px-4 py-2 text-sm font-medium text-muted">
        Leader tools
      </p>
      {children}
    </div>
  );
}
