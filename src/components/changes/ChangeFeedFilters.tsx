import { ChangeCategory, getCategoryLabel } from "@/lib/change-helpers";

export type TimeRange = "24h" | "7d" | "30d" | "all";

export type ChangeFeedFilterState = {
  category: ChangeCategory | "all";
  timeRange: TimeRange;
};

export const DEFAULT_FEED_FILTERS: ChangeFeedFilterState = {
  category: "all",
  timeRange: "7d",
};

const ALL_CATEGORIES: ChangeCategory[] = [
  "price_increase",
  "price_decrease",
  "spec_increase",
  "spec_decrease",
  "deprecation",
  "retirement",
  "new_model",
];

type ChangeFeedFiltersProps = {
  filters: ChangeFeedFilterState;
  onChange: (filters: ChangeFeedFilterState) => void;
};

export function ChangeFeedFilters({ filters, onChange }: ChangeFeedFiltersProps) {
  return (
    <div className="mb-4 flex gap-3">
      <select
        value={filters.category}
        onChange={(e) =>
          onChange({ ...filters, category: e.target.value as ChangeFeedFilterState["category"] })
        }
        className="rounded-md border border-gray-200 px-2 py-1.5 text-sm"
      >
        <option value="all">All change types</option>
        {ALL_CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {getCategoryLabel(cat)}
          </option>
        ))}
      </select>

      <select
        value={filters.timeRange}
        onChange={(e) =>
          onChange({ ...filters, timeRange: e.target.value as TimeRange })
        }
        className="rounded-md border border-gray-200 px-2 py-1.5 text-sm"
      >
        <option value="24h">Last 24 hours</option>
        <option value="7d">Last 7 days</option>
        <option value="30d">Last 30 days</option>
        <option value="all">All time</option>
      </select>
    </div>
  );
}