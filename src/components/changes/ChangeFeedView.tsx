"use client";

import { useMemo, useState } from "react";
import { ChangeEvent } from "@/types/model";
import { classifyChange } from "@/lib/change-helpers";
import { ChangeCard } from "@/components/changes/ChangeCard";
import {
  ChangeFeedFilters,
  ChangeFeedFilterState,
  DEFAULT_FEED_FILTERS,
  TimeRange,
} from "@/components/changes/ChangeFeedFilters";

const RANGE_MS: Record<Exclude<TimeRange, "all">, number> = {
  "24h": 24 * 60 * 60 * 1000,
  "7d": 7 * 24 * 60 * 60 * 1000,
  "30d": 30 * 24 * 60 * 60 * 1000,
};

type ChangeFeedViewProps = {
  events: ChangeEvent[];
};

export function ChangeFeedView({ events }: ChangeFeedViewProps) {
  const [filters, setFilters] = useState<ChangeFeedFilterState>(DEFAULT_FEED_FILTERS);

  const filteredEvents = useMemo(() => {
    const cutoff =
      filters.timeRange === "all" ? null : Date.now() - RANGE_MS[filters.timeRange];

    return events
      .filter((e) => filters.category === "all" || classifyChange(e) === filters.category)
      .filter((e) => cutoff === null || new Date(e.detected_at).getTime() > cutoff)
      .sort((a, b) => new Date(b.detected_at).getTime() - new Date(a.detected_at).getTime());
  }, [events, filters]);

  function handleExplain(event: ChangeEvent) {
    // TODO: wire to the LLM explanation endpoint once it exists — this is
    // deliberately a no-op stub, not auto-called, per the "LLM only on
    // explicit request" rule from the project doc.
    console.log("Explain requested for", event.event_id);
  }

  return (
    <div>
      <ChangeFeedFilters filters={filters} onChange={setFilters} />
      {filteredEvents.length === 0 ? (
        <p className="rounded-lg border border-gray-200 bg-white p-6 text-sm text-gray-500">
          No changes match this filter.
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {filteredEvents.map((event) => (
            <ChangeCard key={event.event_id} event={event} onExplain={handleExplain} />
          ))}
        </div>
      )}
    </div>
  );
}