import { ScrapedModel, PricingTier } from "../types/model";

// Pulls the tier to use for the comparison table / overview.
// Falls back to whatever tier exists if "standard" isn't present —
// never assume pricing[0] is safe on its own, tier order isn't guaranteed.
export function getStandardPricing(model: ScrapedModel): PricingTier | null {
  if (!model.pricing || model.pricing.length === 0) return null;
  return (
    model.pricing.find((p) => p.pricing_type === "standard") ??
    model.pricing[0]
  );
}

// Every currency-formatting spot in the UI should go through this,
// so a null price renders as "—" everywhere instead of "$0.00" or "null".
export function formatPrice(value: number | null, currency = "USD"): string {
  if (value === null || value === undefined) return "—";
  const symbol = currency === "USD" ? "$" : currency + " ";
  return `${symbol}${value.toFixed(2)}`;
}

export function formatContextWindow(tokens: number | null): string {
  if (tokens === null) return "—";
  if (tokens >= 1_000_000) return `${(tokens / 1_000_000).toFixed(tokens % 1_000_000 === 0 ? 0 : 1)}M`;
  if (tokens >= 1_000) return `${Math.round(tokens / 1000)}K`;
  return String(tokens);
}

// Whether a model has more than one pricing tier worth surfacing
// (e.g. standard + batch) — use this to decide whether Model Detail
// needs a tier selector or can just show one row.
export function hasMultiplePricingTiers(model: ScrapedModel): boolean {
  return (model.pricing?.length ?? 0) > 1;
}

// Capability badges are a free-form string array from the scraper,
// not a fixed enum — map known ones to icons, fall back gracefully
// for anything new a provider adds later.
const CAPABILITY_ICON_MAP: Record<string, string> = {
  vision: "ti-eye",
  tool_use: "ti-tool",
  tools: "ti-tool",
  structured_output: "ti-code",
  audio: "ti-microphone",
  video: "ti-video",
  reasoning: "ti-brain",
};

export function getCapabilityIcon(capability: string): string {
  return CAPABILITY_ICON_MAP[capability.toLowerCase()] ?? "ti-sparkles";
}