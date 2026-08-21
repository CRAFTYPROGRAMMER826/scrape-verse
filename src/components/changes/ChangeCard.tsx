import { ArrowUp, ArrowDown, Clock, Plus } from "lucide-react";
import { ChangeEvent } from "@/types/model";

// Classifies a change event into a visual treatment. Price increases and
// deprecations read as "bad" (red/amber), price decreases and capability
// gains read as "good" (green) — this is the same red/green/amber language
// used on the comparison table's row highlighting, keep them in sync.
function getChangeVisual(event: ChangeEvent) {
  const field = event.field_changed;

  if (field === "status" && event.new_value === "deprecated") {
    return { Icon: Clock, bg: "bg-amber-100", color: "text-amber-700" };
  }
  if (field === "status" && event.new_value === "retired") {
    return { Icon: Clock, bg: "bg-gray-100", color: "text-gray-600" };
  }
  if (field === "model_released") {
    return { Icon: Plus, bg: "bg-green-100", color: "text-green-700" };
  }
  if (field.includes("price")) {
    const isIncrease = (event.percentage_change ?? 0) > 0;
    return isIncrease
      ? { Icon: ArrowUp, bg: "bg-red-100", color: "text-red-700" }
      : { Icon: ArrowDown, bg: "bg-green-100", color: "text-green-700" };
  }
  // context window, capabilities, etc. — treat growth as positive by default
  const isIncrease = (event.percentage_change ?? 0) >= 0;
  return isIncrease
    ? { Icon: ArrowUp, bg: "bg-green-100", color: "text-green-700" }
    : { Icon: ArrowDown, bg: "bg-red-100", color: "text-red-700" };
}

function formatChangeText(event: ChangeEvent): string {
  const fieldLabel = event.field_changed.replace(/_/g, " ");
  if (event.old_value === null || event.new_value === null) {
    return `${fieldLabel}: ${event.new_value ?? event.old_value ?? "—"}`;
  }
  const pct =
    event.percentage_change !== null
      ? ` (${event.percentage_change > 0 ? "+" : ""}${event.percentage_change.toFixed(0)}%)`
      : "";
  return `${fieldLabel}: ${event.old_value} → ${event.new_value}${pct}`;
}

function timeAgo(isoString: string): string {
  const diffMs = Date.now() - new Date(isoString).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

type ChangeCardProps = {
  event: ChangeEvent;
  showExplainButton?: boolean;
  onExplain?: (event: ChangeEvent) => void;
};

export function ChangeCard({ event, showExplainButton = true, onExplain }: ChangeCardProps) {
  const { Icon, bg, color } = getChangeVisual(event);

  return (
    <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3">
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${bg}`}>
        <Icon size={16} className={color} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm">
          <span className="font-medium">{event.model_name}</span>{" "}
          <span className="text-gray-500">· {event.provider}</span>
        </p>
        <p className="mt-0.5 text-sm text-gray-600">{formatChangeText(event)}</p>
        <p className="mt-1 text-xs text-gray-400">{timeAgo(event.detected_at)}</p>
      </div>
      {showExplainButton && (
        <button
          onClick={() => onExplain?.(event)}
          className="shrink-0 rounded-md border border-gray-200 px-2.5 py-1 text-xs hover:bg-gray-50"
        >
          Explain
        </button>
      )}
    </div>
  );
}