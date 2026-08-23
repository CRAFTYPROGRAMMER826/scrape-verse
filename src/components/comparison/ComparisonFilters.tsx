export type ComparisonFilterState = {
  provider: string; // "all" or a provider name
  capabilities: string[]; // capabilities that must ALL be present
  minContext: number | null;
  status: string; // "all" | "active" | "deprecated" | "retired"
};

export const DEFAULT_FILTERS: ComparisonFilterState = {
  provider: "all",
  capabilities: [],
  minContext: null,
  // Defaults to hiding retired models — an all-retired table on first
  // load looks broken and buries the models people actually care about.
  status: "active_and_deprecated",
};

type ComparisonFiltersProps = {
  filters: ComparisonFilterState;
  onChange: (filters: ComparisonFilterState) => void;
  providers: string[];
  allCapabilities: string[];
};

export function ComparisonFilters({
  filters,
  onChange,
  providers,
  allCapabilities,
}: ComparisonFiltersProps) {
  function toggleCapability(cap: string) {
    const next = filters.capabilities.includes(cap)
      ? filters.capabilities.filter((c) => c !== cap)
      : [...filters.capabilities, cap];
    onChange({ ...filters, capabilities: next });
  }

  return (
    <div className="mb-4 flex flex-wrap items-end gap-4">
      <div>
        <label className="mb-1 block text-xs text-gray-500">Provider</label>
        <select
          value={filters.provider}
          onChange={(e) => onChange({ ...filters, provider: e.target.value })}
          className="rounded-md border border-gray-200 px-2 py-1.5 text-sm"
        >
          <option value="all">All providers</option>
          {providers.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-xs text-gray-500">Capabilities</label>
        <div className="flex flex-wrap gap-2">
          {allCapabilities.map((cap) => (
            <label key={cap} className="flex items-center gap-1 text-sm">
              <input
                type="checkbox"
                checked={filters.capabilities.includes(cap)}
                onChange={() => toggleCapability(cap)}
              />
              {cap.replace(/_/g, " ")}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs text-gray-500">Min context</label>
        <input
          type="number"
          placeholder="e.g. 100000"
          value={filters.minContext ?? ""}
          onChange={(e) =>
            onChange({
              ...filters,
              minContext: e.target.value ? Number(e.target.value) : null,
            })
          }
          className="w-32 rounded-md border border-gray-200 px-2 py-1.5 text-sm"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs text-gray-500">Status</label>
        <select
          value={filters.status}
          onChange={(e) => onChange({ ...filters, status: e.target.value })}
          className="rounded-md border border-gray-200 px-2 py-1.5 text-sm"
        >
          <option value="active_and_deprecated">Active + deprecated</option>
          <option value="all">All</option>
          <option value="active">Active only</option>
          <option value="deprecated">Deprecated only</option>
          <option value="retired">Retired only</option>
        </select>
      </div>
    </div>
  );
}