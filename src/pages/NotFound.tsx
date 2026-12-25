import { ArrowLeft, CircuitBoard } from 'lucide-react';

export default function NotFound({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-28 text-center">
      <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-ink-900 text-copper-300">
        <CircuitBoard size={24} />
      </span>
      <p className="font-mono text-xs tracking-[0.25em] uppercase text-copper-500 mb-3">Error 404</p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink-900 tracking-tight">
        This circuit doesn't connect
      </h1>
      <p className="mt-3 text-ink-500 max-w-md mx-auto">
        The page you're looking for doesn't exist — but the rest of the portfolio does.
      </p>
      <button
        onClick={() => onNavigate('/')}
        className="mt-8 inline-flex items-center gap-2 rounded-md bg-ink-900 px-6 py-3 text-sm font-semibold text-paper-50 hover:bg-ink-700 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to home
      </button>
    </div>
  );
}
