export default function ForBuildings() {
  return (
    <section id="for-buildings" className="py-32 px-6 bg-accent text-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-xs font-mono font-semibold tracking-widest text-white/60 uppercase mb-6">
              For building managers
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">
              One QR code. Every carrier. Zero effort.
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-10">
              Install OnEntry once and never think about delivery access again. Your
              tenants stop missing packages. Your staff stops buzzing in strangers.
              Your intercom works for you, not against you.
            </p>
            <ul className="space-y-4">
              {[
                "Works with UPS, FedEx, DoorDash, Instacart, Amazon — all carriers",
                "No hardware installation required",
                "Full audit log of every building entry",
                "Invite your team across all properties in one click",
                "Dedicated support with ticketing built in",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-white/80 text-sm">
                  <svg className="w-5 h-5 text-white shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white/10 rounded-2xl p-8 border border-white/20">
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-6 border-b border-white/10">
                <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center text-lg">🏢</div>
                <div>
                  <div className="font-semibold text-sm">The Waverly</div>
                  <div className="text-white/50 text-xs">2140 Pine St · Active</div>
                </div>
                <div className="ml-auto text-xs font-mono font-semibold text-white/60">LIVE</div>
              </div>
              {[
                { label: "Entries today", value: "47" },
                { label: "Denied", value: "2" },
                { label: "Active pass", value: "88s" },
                { label: "Open tickets", value: "0" },
              ].map((row) => (
                <div key={row.label} className="flex justify-between items-center">
                  <span className="text-white/60 text-sm">{row.label}</span>
                  <span className="font-semibold text-sm">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
