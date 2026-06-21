"use client";
import Link from "next/link";
import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-paper/90 backdrop-blur-sm border-b border-ink/5">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-ink">
            on<span className="text-accent">entry</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="#how-it-works" className="text-sm font-medium text-slate hover:text-ink transition-colors">
            How it works
          </Link>
          <Link href="#features" className="text-sm font-medium text-slate hover:text-ink transition-colors">
            Features
          </Link>
          <Link href="#for-buildings" className="text-sm font-medium text-slate hover:text-ink transition-colors">
            For buildings
          </Link>
          <Link href="#demo" className="text-sm font-semibold bg-accent text-white px-4 py-2 rounded-md hover:bg-accent/90 transition-colors">
            Request demo
          </Link>
        </div>

        <button
          className="md:hidden text-ink"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-paper border-t border-ink/5 px-6 py-4 flex flex-col gap-4">
          <Link href="#how-it-works" className="text-sm font-medium text-slate" onClick={() => setOpen(false)}>How it works</Link>
          <Link href="#features" className="text-sm font-medium text-slate" onClick={() => setOpen(false)}>Features</Link>
          <Link href="#for-buildings" className="text-sm font-medium text-slate" onClick={() => setOpen(false)}>For buildings</Link>
          <Link href="#demo" className="text-sm font-semibold text-accent" onClick={() => setOpen(false)}>Request demo</Link>
        </div>
      )}
    </nav>
  );
}
