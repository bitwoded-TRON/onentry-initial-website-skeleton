const features = [
  {
    icon: "🔄",
    title: "Rotating entry passes",
    description:
      "Every pass expires in 90 seconds and regenerates automatically. Shared or leaked codes are useless before they can be used.",
  },
  {
    icon: "📦",
    title: "Delivery verification",
    description:
      "Package label and receipt scanning confirms it's a real delivery. No receipt, no entry — buildings stay safe.",
  },
  {
    icon: "📞",
    title: "Intercom auto-answer",
    description:
      "OnEntry listens on the building intercom 24/7. When a verified driver dials 001, the door opens automatically.",
  },
  {
    icon: "🏢",
    title: "Franchise-level management",
    description:
      "Manage access across all your properties from one dashboard. Onboard an entire real estate portfolio in minutes.",
  },
  {
    icon: "📊",
    title: "Full access logs",
    description:
      "Every entry is logged — driver, carrier, package, timestamp, door. Denied entries and flagged events surface instantly.",
  },
  {
    icon: "🤖",
    title: "Built for what's next",
    description:
      "The same infrastructure that works for DoorDash today will work for autonomous delivery robots tomorrow. OnEntry is the access layer for the future.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <span className="inline-block text-xs font-mono font-semibold tracking-widest text-accent uppercase mb-6">
          Features
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-20 max-w-xl">
          Everything a building needs. Nothing a driver has to think about.
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-xl border border-ink/8 bg-white/40 hover:border-accent/30 transition-colors"
            >
              <span className="text-2xl mb-4 block">{feature.icon}</span>
              <h3 className="text-lg font-semibold tracking-tight text-ink mb-2">
                {feature.title}
              </h3>
              <p className="text-slate text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
