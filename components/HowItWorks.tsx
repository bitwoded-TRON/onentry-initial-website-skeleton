const steps = [
  {
    number: "01",
    title: "Scan the building QR",
    description:
      "A permanent OnEntry QR code lives at the building entrance. The driver scans it on arrival — no app account needed beyond Apple ID.",
  },
  {
    number: "02",
    title: "Verify the delivery",
    description:
      "The driver scans their package label or receipt. OnEntry confirms it's a real delivery, not a tailgater.",
  },
  {
    number: "03",
    title: "Dial 001 at the buzzer",
    description:
      "OnEntry auto-answers the intercom and buzzes the driver in within seconds. No human needed on the building side.",
  },
  {
    number: "04",
    title: "90-second rotating pass",
    description:
      "The entry pass expires in 90 seconds and regenerates instantly. Even if a code is seen or shared, it's already dead.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 px-6 bg-ink text-paper">
      <div className="max-w-6xl mx-auto">
        <span className="inline-block text-xs font-mono font-semibold tracking-widest text-accent uppercase mb-6">
          The flow
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-20 max-w-xl">
          From curb to lobby in under ten seconds.
        </h2>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-16">
          {steps.map((step) => (
            <div key={step.number} className="flex gap-6">
              <span className="font-mono text-sm font-semibold text-accent shrink-0 mt-1">
                {step.number}
              </span>
              <div>
                <h3 className="text-xl font-semibold tracking-tight mb-3">{step.title}</h3>
                <p className="text-paper/60 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
