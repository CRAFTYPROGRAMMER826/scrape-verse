import { getModels, getChangeEvents } from "@/lib/api";
import { ComparisonView } from "@/components/comparison/ComparisonView";
import { SelfHealingStatus, ScraperHealth } from "@/components/shared/SelfHealingStatus";

const MOCK_HEALTH: ScraperHealth = {
  status: "healthy",
  last_run_at: new Date(Date.now() - 4 * 60 * 1000).toISOString(),
  note: null,
};

export default async function ComparisonPage() {
  const [models, changeEvents] = await Promise.all([getModels(), getChangeEvents()]);

  return (
    <div>
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-xl font-medium">Model comparison</h1>
          <p className="text-sm text-gray-500">Sort and filter all tracked models</p>
        </div>
        <SelfHealingStatus health={MOCK_HEALTH} />
      </div>
      <ComparisonView models={models} changeEvents={changeEvents} />
    </div>
  );
}