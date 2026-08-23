type StatCardProps = {
  label: string;
  value: string | number;
  emphasis?: "default" | "highlight" | "danger";
};

const EMPHASIS_STYLES: Record<NonNullable<StatCardProps["emphasis"]>, string> = {
  default: "border-gray-200 bg-white",
  // Used for the one stat worth drawing the eye to (e.g. "changes this
  // week") — a soft green card, not a red/alarm color, since a nonzero
  // change count is informative, not necessarily bad.
  highlight: "border-green-200 bg-green-50",
  danger: "border-red-200 bg-red-50",
};

export function StatCard({ label, value, emphasis = "default" }: StatCardProps) {
  return (
    <div className={`rounded-xl border p-4 ${EMPHASIS_STYLES[emphasis]}`}>
      <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wide text-gray-400">
        {label}
      </p>
      <p className="font-mono text-2xl tabular-nums text-gray-900">{value}</p>
    </div>
  );
}