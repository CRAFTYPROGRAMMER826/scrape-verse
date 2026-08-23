"use client";

import { useMemo, useState } from "react";
import { ScrapedModel, ChangeEvent } from "@/types/model";
import {
  ComparisonFilters,
  ComparisonFilterState,
  DEFAULT_FILTERS,
} from "@/components/comparison/ComparisonFilters";
import { ComparisonTable } from "@/components/comparison/ComparisonTable";

const RECENT_WINDOW_MS = 24 * 60 * 60 * 1000;

function statusMatches(filterStatus: string, modelStatus: string | null): boolean {
  if (filterStatus === "all") return true;
  if (filterStatus === "active_and_deprecated") {
    return modelStatus === "active" || modelStatus === "deprecated";
  }
  return modelStatus === filterStatus;
}

type ComparisonViewProps = {
  models: ScrapedModel[];
  changeEvents: ChangeEvent[];
};

export function ComparisonView({ models, changeEvents }: ComparisonViewProps) {
  const [filters, setFilters] = useState<ComparisonFilterState>(DEFAULT_FILTERS);

  const providers = useMemo(
    () => Array.from(new Set(models.map((m) => m.provider))).sort(),
    [models]
  );

  const allCapabilities = useMemo(
    () => Array.from(new Set(models.flatMap((m) => m.capabilities))).sort(),
    [models]
  );

  const recentlyChangedSlugs = useMemo(() => {
    const cutoff = Date.now() - RECENT_WINDOW_MS;
    return new Set(
      changeEvents
        .filter((e) => new Date(e.detected_at).getTime() > cutoff)
        .map((e) => e.model_slug)
        .filter((slug): slug is string => slug !== null)
    );
  }, [changeEvents]);

  const filteredModels = useMemo(() => {
    return models.filter((m) => {
      if (filters.provider !== "all" && m.provider !== filters.provider) return false;
      if (!statusMatches(filters.status, m.status)) return false;
      if (
        filters.capabilities.length > 0 &&
        !filters.capabilities.every((cap) => m.capabilities.includes(cap))
      )
        return false;
      if (filters.minContext !== null) {
        if (m.context_window === null || m.context_window < filters.minContext) return false;
      }
      return true;
    });
  }, [models, filters]);

  // When a context-window threshold empties the results, surface the
  // closest matches from the whole (unfiltered-by-context) set instead of
  // a blank table — see section 8 of the project doc.
  const closestMatches = useMemo(() => {
    if (filteredModels.length > 0 || filters.minContext === null) return undefined;
    return [...models]
      .filter((m) => m.context_window !== null)
      .sort(
        (a, b) =>
          Math.abs((a.context_window ?? 0) - filters.minContext!) -
          Math.abs((b.context_window ?? 0) - filters.minContext!)
      )
      .slice(0, 3);
  }, [models, filteredModels, filters.minContext]);

  return (
    <div>
      <ComparisonFilters
        filters={filters}
        onChange={setFilters}
        providers={providers}
        allCapabilities={allCapabilities}
      />
      <ComparisonTable
        models={filteredModels}
        recentlyChangedSlugs={recentlyChangedSlugs}
        closestMatches={closestMatches}
      />
    </div>
  );
}