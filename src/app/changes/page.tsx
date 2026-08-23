import { getChangeEvents } from "@/lib/api";
import { ChangeFeedView } from "@/components/changes/ChangeFeedView";
import { SelfHealingStatus, ScraperHealth } from "@/components/shared/SelfHealingStatus";

const MOCK_HEALTH: ScraperHealth = {
  status: "healthy",
  last_run_at: new Date(Date.now() - 4 * 60 * 1000).toISOString(),
  note: null,
};

export default async function ChangesPage() {
  const events = await getChangeEvents();

  return (
    <div className="max-w-3xl">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-xl font-medium">Change feed</h1>
          <p className="text-sm text-gray-500">Reverse-chronological detected changes</p>
        </div>
        <SelfHealingStatus health={MOCK_HEALTH} />
      </div>
      <ChangeFeedView events={events} />
    </div>
  );
}