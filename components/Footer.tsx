export default function Footer() {
  return (
    <footer className="border-t border-ink/8 px-6 py-12">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <span className="text-lg font-bold tracking-tight text-ink">
            on<span className="text-accent">entry</span>
          </span>
          <p className="text-xs text-muted mt-1">Access infrastructure for the last mile.</p>
        </div>
        <div className="flex gap-8 text-sm text-slate">
          <a href="mailto:hello@onentry.io" className="hover:text-ink transition-colors">hello@onentry.io</a>
          <a href="#" className="hover:text-ink transition-colors">Privacy</a>
          <a href="#" className="hover:text-ink transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
