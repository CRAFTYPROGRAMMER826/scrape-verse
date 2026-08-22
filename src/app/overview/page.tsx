import { Table2, Activity } from "lucide-react";
import { getModels, getChangeEvents } from "@/lib/api";
import { StatCard } from "@/components/overview/StatCard";
import { QuickNavCard } from "@/components/overview/QuickNavCard";
import { ChangeCard } from "@/components/changes/ChangeCard";
import { SelfHealingStatus, ScraperHealth } from "@/components/shared/SelfHealingStatus";

// TODO: replace with a real scraper-health endpoint once the backend
// exposes one — this shape isn't confirmed yet (see prior note).
const MOCK_HEALTH: ScraperHealth = {
  status: "healthy",
  last_run_at: new Date(Date.now() - 4 * 60 * 1000).toISOString(),
  note: "No adaptation needed",
};

export default async function OverviewPage() {
  const [models, changes] = await Promise.all([getModels(), getChangeEvents()]);

  const providerCount = new Set(models.map((m) => m.provider)).size;
  const recentChanges = [...changes]
    .sort((a, b) => new Date(b.detected_at).getTime() - new Date(a.detected_at).getTime())
    .slice(0, 3);

  const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const changesLast7d = changes.filter(
    (c) => new Date(c.detected_at).getTime() > sevenDaysAgo
  ).length;

  return (
    <div className="max-w-4xl">
      <div className="mb-6 flex items-start justify-between">
        <h1 className="text-xl font-medium">Overview</h1>
        <SelfHealingStatus health={MOCK_HEALTH} />
      </div>

      <div className="mb-8 grid grid-cols-4 gap-3">
        <StatCard label="Providers tracked" value={providerCount} />
        <StatCard label="Models tracked" value={models.length} />
        <StatCard label="Changes this week" value={changesLast7d} emphasis="highlight" />
        <StatCard label="Last scrape" value="4m ago" />
      </div>

      <h2 className="mb-3 text-sm font-medium text-gray-700">Recent changes</h2>
      <div className="mb-6 flex flex-col gap-2">
        {recentChanges.map((event) => (
          <ChangeCard key={event.event_id} event={event} showExplainButton={false} />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <QuickNavCard
          href="/comparison"
          icon={Table2}
          title="Model comparison"
          subtitle="Sort and filter all tracked models"
        />
        <QuickNavCard
          href="/changes"
          icon={Activity}
          title="Change feed"
          subtitle="See everything that changed, in order"
        />
      </div>
    </div>
  );
}