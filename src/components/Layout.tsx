import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  eyebrow?: string;
  description?: string;
}

export function Layout({ children, title, eyebrow, description }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-5 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-slate-950"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950 text-white">
              <Sparkles size={18} aria-hidden="true" />
            </span>
            Wobb Creator Finder
          </Link>

          {title && (
            <div className="max-w-3xl text-left">
              {eyebrow && (
                <p className="text-sm font-semibold text-indigo-700">
                  {eyebrow}
                </p>
              )}
              <h1 className="mt-2 text-3xl font-bold text-slate-950 sm:text-5xl">
                {title}
              </h1>
              {description && (
                <p className="mt-3 max-w-2xl text-base text-slate-600">
                  {description}
                </p>
              )}
            </div>
          )}
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
