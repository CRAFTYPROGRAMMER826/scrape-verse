import { PricingTier } from "@/types/model";
import { formatPrice } from "@/lib/model-helpers";

type PricingTierTableProps = {
  tiers: PricingTier[];
};

export function PricingTierTable({ tiers }: PricingTierTableProps) {
  if (tiers.length === 0) {
    return <p className="text-sm text-gray-400">No pricing published.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full min-w-[560px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-gray-200 text-left text-xs text-gray-500">
            <th className="px-3 py-2 font-normal">Tier</th>
            <th className="px-3 py-2 text-right font-normal">Input $/M</th>
            <th className="px-3 py-2 text-right font-normal">Output $/M</th>
            <th className="px-3 py-2 text-right font-normal">Cached input $/M</th>
            <th className="px-3 py-2 text-right font-normal">Cache write 5m $/M</th>
            <th className="px-3 py-2 text-right font-normal">Cache write 1h $/M</th>
          </tr>
        </thead>
        <tbody>
          {tiers.map((tier, i) => (
            <tr key={`${tier.pricing_type}-${i}`} className="border-b border-gray-100 last:border-0">
              <td className="px-3 py-2.5 font-medium capitalize">{tier.pricing_type}</td>
              <td className="px-3 py-2.5 text-right">
                {formatPrice(tier.input_price_per_1m_tokens, tier.currency)}
              </td>
              <td className="px-3 py-2.5 text-right">
                {formatPrice(tier.output_price_per_1m_tokens, tier.currency)}
              </td>
              <td className="px-3 py-2.5 text-right">
                {formatPrice(tier.cached_input_price_per_1m_tokens, tier.currency)}
              </td>
              <td className="px-3 py-2.5 text-right">
                {formatPrice(tier.cache_write_5m_price_per_1m_tokens, tier.currency)}
              </td>
              <td className="px-3 py-2.5 text-right">
                {formatPrice(tier.cache_write_1h_price_per_1m_tokens, tier.currency)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}