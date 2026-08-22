import { ChangeEvent } from "@/types/model";
import { getChangeVisual, formatChangeText, timeAgo } from "@/lib/change-helpers";

type ChangeCardProps = {
  event: ChangeEvent;
  showExplainButton?: boolean;
  onExplain?: (event: ChangeEvent) => void;
};

export function ChangeCard({ event, showExplainButton = true, onExplain }: ChangeCardProps) {
  const { Icon, bg } = getChangeVisual(event);

  return (
    <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3">
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${bg}`}>
        <Icon size={16} className="text-white" strokeWidth={2.5} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm">
          <span className="font-medium">{event.model_name}</span>{" "}
          <span className="text-gray-500">· {event.provider}</span>
        </p>
        <p className="mt-0.5 text-sm text-gray-600">{formatChangeText(event)}</p>
        <p className="mt-1 font-mono text-xs tabular-nums text-gray-400">
          {timeAgo(event.detected_at)}
        </p>
      </div>
      {showExplainButton && (
        <button
          onClick={() => onExplain?.(event)}
          className="shrink-0 rounded-lg border border-gray-200 px-2.5 py-1 text-xs hover:bg-gray-50"
        >
          Explain
        </button>
      )}
    </div>
  );
}