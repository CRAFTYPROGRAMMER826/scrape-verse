// Matches Adithya's Bright Data scraper output exactly.
// Do not "simplify" this to match the original doc's flat schema —
// the doc's schema was a first draft; this is what the scraper actually produces.

export type PricingTier = {
  pricing_type: string; // e.g. "standard", possibly "batch" later
  input_price_per_1m_tokens: number | null;
  output_price_per_1m_tokens: number | null;
  cached_input_price_per_1m_tokens: number | null;
  cache_write_5m_price_per_1m_tokens: number | null;
  cache_write_1h_price_per_1m_tokens: number | null;
  currency: string;
};

export type ScrapedModel = {
  provider: string;
  model_name: string;
  model_id: string | null;
  model_slug: string | null;
  description: string | null;
  context_window: number | null;
  max_output_tokens: number | null;
  knowledge_cutoff: string | null;
  input_modalities: string[];
  output_modalities: string[];
  capabilities: string[];
  supported_endpoints: string[];
  supported_tools: string[];
  pricing: PricingTier[];
  service_pricing: unknown[]; // shape unknown yet — treat as opaque until a real example shows up
  provider_model_ids: Record<string, string>;
  regions: string[];
  status: string | null;
  source_url: string | null;
  scraped_at: string | null;
};

// A single detected change between two scrapes of the same model.
// This is OUR schema (matches section 12 of the doc), not the scraper's —
// the backend produces this by diffing two ScrapedModel snapshots.
export type ChangeEvent = {
  event_id: string;
  provider: string;
  model_name: string;
  model_slug: string | null;
  field_changed: string;
  old_value: string | null;
  new_value: string | null;
  percentage_change: number | null;
  detected_at: string;
};