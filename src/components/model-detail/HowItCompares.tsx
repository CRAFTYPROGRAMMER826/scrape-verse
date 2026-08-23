import { ComparisonStats } from "@/lib/model-helpers";

type HowItComparesProps = {
  stats: ComparisonStats;
};

function diffText(diffPct: number | null, label: string): string {
  if (diffPct === null) return `No median available for ${label} yet.`;
  const rounded = Math.abs(diffPct).toFixed(0);
  return diffPct < 0
    ? `${rounded}% cheaper than the median ${label}`
    : `${rounded}% above the median ${label}`;
}

export function HowItCompares({ stats }: HowItComparesProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <p className="mb-2 text-xs font-medium text-gray-500">How it compares</p>
      <p className="text-sm text-gray-700">{diffText(stats.inputDiffPct, "input price")}</p>
      <p className="mt-1 text-sm text-gray-700">{diffText(stats.outputDiffPct, "output price")}</p>
      <p className="mt-2 text-xs text-gray-400">
        Against {stats.medianInputPrice !== null ? "active, comparable" : "no"} tracked models
      </p>
    </div>
  );
}