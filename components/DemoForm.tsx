"use client";
import { useState } from "react";

export default function DemoForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: wire to backend / Airtable marketing CRM
    setSubmitted(true);
  }

  return (
    <section id="demo" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-xl">
          <span className="inline-block text-xs font-mono font-semibold tracking-widest text-accent uppercase mb-6">
            Get started
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Request a demo.
          </h2>
          <p className="text-slate text-lg mb-12">
            We&apos;ll reach out within a few hours to walk you through OnEntry and get
            your first building live.
          </p>

          {submitted ? (
            <div className="p-8 rounded-xl bg-accent/5 border border-accent/20">
              <div className="text-2xl font-bold tracking-tight text-ink mb-2">You&apos;re on the list.</div>
              <p className="text-slate">We&apos;ll be in touch shortly — usually within a few hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-ink mb-2">First name</label>
                  <input
                    type="text"
                    required
                    placeholder="Alex"
                    className="w-full px-4 py-3 rounded-lg border border-ink/15 bg-white text-ink placeholder-muted focus:outline-none focus:border-accent transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Last name</label>
                  <input
                    type="text"
                    required
                    placeholder="Rivera"
                    className="w-full px-4 py-3 rounded-lg border border-ink/15 bg-white text-ink placeholder-muted focus:outline-none focus:border-accent transition-colors text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-2">Work email</label>
                <input
                  type="email"
                  required
                  placeholder="alex@greystone.com"
                  className="w-full px-4 py-3 rounded-lg border border-ink/15 bg-white text-ink placeholder-muted focus:outline-none focus:border-accent transition-colors text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-2">Company / property name</label>
                <input
                  type="text"
                  required
                  placeholder="Greystone Real Estate"
                  className="w-full px-4 py-3 rounded-lg border border-ink/15 bg-white text-ink placeholder-muted focus:outline-none focus:border-accent transition-colors text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-2">Number of buildings</label>
                <select className="w-full px-4 py-3 rounded-lg border border-ink/15 bg-white text-ink focus:outline-none focus:border-accent transition-colors text-sm">
                  <option>1–5</option>
                  <option>6–20</option>
                  <option>21–100</option>
                  <option>100+</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-accent text-white font-semibold rounded-lg hover:bg-accent/90 transition-colors text-base"
              >
                Request demo
              </button>
              <p className="text-xs text-muted text-center">
                No spam. No sales calls unless you ask for one.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
