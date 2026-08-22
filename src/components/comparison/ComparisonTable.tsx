import Link from "next/link";
import { ScrapedModel } from "@/types/model";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { CapabilityIcons } from "@/components/shared/CapabilityIcons";
import {
  getStandardPricing,
  formatPrice,
  formatContextWindow,
} from "@/lib/model-helpers";

type ComparisonTableProps = {
  models: ScrapedModel[];
  // slugs with a change detected in roughly the last 24h — this drives the
  // row highlight, NOT the status badge. Status (active/deprecated/retired)
  // is permanent; this highlight is temporary and clears once the change
  // ages out. Keeping these two signals separate was the fix from the
  // Figma Make review, where deprecated rows stayed red forever.
  recentlyChangedSlugs: Set<string>;
  // shown instead of the table when a threshold filter (e.g. min context)
  // returns zero rows — see the "no fabricated empty state" rule from the doc.
  closestMatches?: ScrapedModel[];
};

export function ComparisonTable({
  models,
  recentlyChangedSlugs,
  closestMatches,
}: ComparisonTableProps) {
  if (models.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-6 text-sm">
        <p className="mb-3 text-gray-600">No models currently satisfy this filter.</p>
        {closestMatches && closestMatches.length > 0 && (
          <>
            <p className="mb-2 text-xs font-medium text-gray-500">Closest available</p>
            <ul className="flex flex-col gap-1">
              {closestMatches.map((m) => (
                <li key={m.model_slug} className="text-gray-700">
                  {m.model_name} — {formatContextWindow(m.context_window)}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="w-full min-w-[720px] border-collapse text-sm">
        <thead>
          <tr className="sticky top-0 border-b border-gray-200 bg-white text-left text-[11px] uppercase tracking-wide text-gray-400">
            <th className="px-3 py-2 font-medium">Model</th>
            <th className="px-3 py-2 font-medium">Provider</th>
            <th className="px-3 py-2 font-medium">Status</th>
            <th className="px-3 py-2 text-right font-medium">Input $/M</th>
            <th className="px-3 py-2 text-right font-medium">Output $/M</th>
            <th className="px-3 py-2 text-right font-medium">Context</th>
            <th className="px-3 py-2 font-medium">Capabilities</th>
          </tr>
        </thead>
        <tbody>
          {models.map((model) => {
            const pricing = getStandardPricing(model);
            const isRecent =
              model.model_slug !== null && recentlyChangedSlugs.has(model.model_slug);

            return (
              <tr
                key={model.model_slug ?? model.model_name}
                className={`border-b border-gray-100 last:border-0 ${
                  isRecent ? "bg-red-50 hover:bg-red-100/70" : "hover:bg-gray-50"
                }`}
              >
                <td className="px-3 py-2.5 font-medium">
                  {model.model_slug ? (
                    <Link href={`/model/${model.model_slug}`} className="hover:underline">
                      {model.model_name}
                    </Link>
                  ) : (
                    model.model_name
                  )}
                </td>
                <td className="px-3 py-2.5 text-gray-600">{model.provider}</td>
                <td className="px-3 py-2.5">
                  <StatusBadge status={model.status} />
                </td>
                <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                  {formatPrice(pricing?.input_price_per_1m_tokens ?? null)}
                </td>
                <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                  {formatPrice(pricing?.output_price_per_1m_tokens ?? null)}
                </td>
                <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                  {formatContextWindow(model.context_window)}
                </td>
                <td className="px-3 py-2.5">
                  <CapabilityIcons capabilities={model.capabilities} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}