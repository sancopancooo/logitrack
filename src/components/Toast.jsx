import { CheckCircle2, RotateCcw, X } from 'lucide-react';

export default function Toast({ toast, onDismiss, onUndo }) {
  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-900 px-4 py-3 text-sm text-white shadow-xl dark:border-slate-700 dark:bg-slate-800">
      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
      <span>{toast.message}</span>
      {toast.canUndo && onUndo && (
        <button
          type="button"
          onClick={onUndo}
          className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-1 text-xs font-semibold text-amber-300 transition hover:bg-white/20"
        >
          <RotateCcw className="h-3 w-3" />
          Geri Al
        </button>
      )}
      <button
        type="button"
        onClick={onDismiss}
        className="rounded-md p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
