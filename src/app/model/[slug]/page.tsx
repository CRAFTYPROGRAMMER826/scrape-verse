import { notFound } from "next/navigation";
import { getModels, getChangeEvents } from "@/lib/api";
import { formatContextWindow, computeComparisonStats } from "@/lib/model-helpers";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { CapabilityIcons } from "@/components/shared/CapabilityIcons";
import { PricingTierTable } from "@/components/model-detail/PricingTierTable";
import { HowItCompares } from "@/components/model-detail/HowItCompares";
import { ChangeCard } from "@/components/changes/ChangeCard";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ModelDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [models, changeEvents] = await Promise.all([getModels(), getChangeEvents()]);

  const model = models.find((m) => m.model_slug === slug);
  if (!model) notFound();

  const stats = computeComparisonStats(model, models);
  const history = changeEvents
    .filter((e) => e.model_slug === slug)
    .sort((a, b) => new Date(b.detected_at).getTime() - new Date(a.detected_at).getTime());

  return (
    <div className="max-w-4xl">
      <div className="mb-1 flex items-center gap-2">
        <h1 className="text-xl font-medium">{model.model_name}</h1>
        <StatusBadge status={model.status} />
      </div>
      <p className="mb-6 text-sm text-gray-500">
        {model.provider}
        {model.source_url && (
          <>
            {" · "}
            <a href={model.source_url} target="_blank" rel="noreferrer" className="underline">
              View source
            </a>
          </>
        )}
      </p>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 flex flex-col gap-6">
          <div>
            <p className="mb-2 text-xs font-medium text-gray-500">Pricing</p>
            <PricingTierTable tiers={model.pricing} />
          </div>

          <div>
            <p className="mb-2 text-xs font-medium text-gray-500">Full spec sheet</p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-2 rounded-lg border border-gray-200 bg-white p-4 text-sm">
              <dt className="text-gray-500">Context window</dt>
              <dd>{formatContextWindow(model.context_window)}</dd>
              <dt className="text-gray-500">Max output tokens</dt>
              <dd>{model.max_output_tokens ?? "—"}</dd>
              <dt className="text-gray-500">Knowledge cutoff</dt>
              <dd>{model.knowledge_cutoff ?? "—"}</dd>
              <dt className="text-gray-500">Input modalities</dt>
              <dd>{model.input_modalities.join(", ") || "—"}</dd>
              <dt className="text-gray-500">Output modalities</dt>
              <dd>{model.output_modalities.join(", ") || "—"}</dd>
              <dt className="text-gray-500">Capabilities</dt>
              <dd>
                <CapabilityIcons capabilities={model.capabilities} />
              </dd>
            </dl>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium text-gray-500">Historical changes</p>
            {history.length === 0 ? (
              <p className="text-sm text-gray-400">No changes detected yet for this model.</p>
            ) : (
              <div className="flex flex-col gap-2">
                {history.map((event) => (
                  <ChangeCard key={event.event_id} event={event} showExplainButton={false} />
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <HowItCompares stats={stats} />
        </div>
      </div>
    </div>
  );
}