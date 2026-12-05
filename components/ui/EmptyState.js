import Mascot from "@/components/learn/Mascot";

export default function EmptyState({ title = "មិនទាន់មានទិន្នន័យ", hint, action }) {
  return (
    <div className="flex flex-col items-center gap-3 py-10 text-center">
      <Mascot className="size-20" />
      <p className="text-lg font-bold">{title}</p>
      {hint && <p className="max-w-xs text-ink/70">{hint}</p>}
      {action}
    </div>
  );
}
