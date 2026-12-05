import { AlertTriangle, RotateCcw } from "lucide-react";

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert" className="rounded-2xl border border-danger/30 bg-danger/5 p-5 text-center">
      <AlertTriangle className="mx-auto mb-2 text-danger" aria-hidden="true" />
      <p className="mb-3 font-medium text-danger">{message}</p>
      <button
        onClick={onRetry}
        className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-danger px-4 font-bold text-danger transition active:translate-y-px"
      >
        <RotateCcw size={18} aria-hidden="true" /> ព្យាយាមម្តងទៀត
      </button>
    </div>
  );
}
