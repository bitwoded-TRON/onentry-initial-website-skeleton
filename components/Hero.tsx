import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center pt-16 px-6">
      <div className="max-w-6xl mx-auto w-full">
        <div className="max-w-3xl">
          <span className="inline-block text-xs font-mono font-semibold tracking-widest text-accent uppercase mb-6">
            Access infrastructure
          </span>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-ink leading-[1.05] mb-8">
            Drivers get in.
            <br />
            Buildings stay
            <br />
            <span className="text-accent">secure.</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate leading-relaxed max-w-xl mb-12">
            OnEntry is the access layer between delivery drivers and residential buildings.
            No calls. No waiting. No failed deliveries.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#demo"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-semibold rounded-lg hover:bg-accent/90 transition-colors text-base"
            >
              Request a demo
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex items-center justify-center px-8 py-4 bg-ink/5 text-ink font-semibold rounded-lg hover:bg-ink/10 transition-colors text-base"
            >
              See how it works
            </Link>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-3 gap-8 max-w-lg">
          {[
            { value: "< 10s", label: "Average entry time" },
            { value: "90s", label: "Pass rotation cycle" },
            { value: "0", label: "Failed deliveries" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold tracking-tight text-accent">{stat.value}</div>
              <div className="text-sm text-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
