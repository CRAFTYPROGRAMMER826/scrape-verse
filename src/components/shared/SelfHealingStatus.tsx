// This shape isn't in the scraper output — it's produced separately by
// whatever monitors the scraping pipeline itself. Not confirmed with the
// backend yet; treat as a placeholder contract until someone owns it.
export type ScraperHealth = {
  status: "healthy" | "adapting" | "recovered";
  last_run_at: string;
  note: string | null;
};

const STATUS_DOT_COLOR: Record<ScraperHealth["status"], string> = {
  healthy: "bg-green-500",
  adapting: "bg-amber-500",
  recovered: "bg-blue-500",
};

const STATUS_LABEL: Record<ScraperHealth["status"], string> = {
  healthy: "Healthy",
  adapting: "Adapting",
  recovered: "Recovered",
};

function timeAgo(isoString: string): string {
  const diffMs = Date.now() - new Date(isoString).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

type SelfHealingStatusProps = {
  health: ScraperHealth;
};

export function SelfHealingStatus({ health }: SelfHealingStatusProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm">
      <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-gray-400">
        Self-healing status
      </p>
      <div className="flex items-center gap-1.5">
        <span className={`h-2 w-2 rounded-full ${STATUS_DOT_COLOR[health.status]}`} />
        <span className="font-medium">{STATUS_LABEL[health.status]}</span>
        <span className="font-mono text-xs tabular-nums text-gray-400">
          · {timeAgo(health.last_run_at)}
        </span>
      </div>
      {health.note && <p className="mt-1 text-xs text-gray-500">{health.note}</p>}
    </div>
  );
}