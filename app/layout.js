import WorkspaceControls from "@/components/WorkspaceControls";
import Link from "next/link";
import { IS_MOCK } from "@/lib/db";
import "./globals.css";

export const dynamic = "force-dynamic";
export const metadata = {
  title: { default: "Proof, not paper", template: "%s · Proof, not paper" },
  description:
    "Hire on real work. Employers set a short practical task; candidates show what they can do without a CV.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" >
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold"
        >
          Skip to main content
        </a>
        <header className="border-b border-ink/15 bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
            <Link href="/" className="text-lg font-bold text-ink no-underline">
              <span className="brand-mark" aria-hidden="true">P.</span> proof, not paper.
            </Link>
            <WorkspaceControls />
          </div>
        </header>
        {IS_MOCK ? (
          <aside aria-label="Demo mode" className="border-b-2 border-amber bg-amber-tint">
            <div className="mx-auto max-w-5xl px-5 py-3 text-sm">
              <p>
                <strong>Demo mode:</strong> nothing is saved permanently yet. Synthetic data is kept in memory and can disappear
                at any time.
              </p>
            </div>
          </aside>
        ) : null}
        <main id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 focus:outline-none">
          {children}
        </main>
        <footer className="border-t-2 border-ink/10">
          <p className="mx-auto max-w-5xl px-5 py-6 text-sm text-muted">
            A work sample shows one piece of work. It is not a verdict on anyone&apos;s overall ability.
          </p>
        </footer>
      </body>
    </html>
  );
}
