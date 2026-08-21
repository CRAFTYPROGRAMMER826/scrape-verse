import { ArrowUp, ArrowDown, Clock, Plus } from "lucide-react";
import { ChangeEvent } from "@/types/model";

export type ChangeCategory =
  | "price_increase"
  | "price_decrease"
  | "spec_increase"
  | "spec_decrease"
  | "deprecation"
  | "retirement"
  | "new_model";

export function classifyChange(event: ChangeEvent): ChangeCategory {
  const field = event.field_changed;

  if (field === "status" && event.new_value === "deprecated") return "deprecation";
  if (field === "status" && event.new_value === "retired") return "retirement";
  if (field === "model_released") return "new_model";

  const isIncrease = (event.percentage_change ?? 0) >= 0;
  if (field.includes("price")) return isIncrease ? "price_increase" : "price_decrease";
  return isIncrease ? "spec_increase" : "spec_decrease";
}

const CATEGORY_LABEL: Record<ChangeCategory, string> = {
  price_increase: "Price increase",
  price_decrease: "Price decrease",
  spec_increase: "Spec increase",
  spec_decrease: "Spec decrease",
  deprecation: "Deprecation",
  retirement: "Retirement",
  new_model: "New model",
};

export function getCategoryLabel(category: ChangeCategory): string {
  return CATEGORY_LABEL[category];
}

// Icon + color per category. "Good for a developer" reads green, "worth
// caution" reads red/amber — this is the visual language shared across
// the comparison table row tint, the overview teaser, and this feed.
export function getChangeVisual(event: ChangeEvent) {
  const category = classifyChange(event);
  switch (category) {
    case "price_increase":
      return { Icon: ArrowUp, bg: "bg-red-100", color: "text-red-700" };
    case "price_decrease":
      return { Icon: ArrowDown, bg: "bg-green-100", color: "text-green-700" };
    case "spec_increase":
      return { Icon: ArrowUp, bg: "bg-green-100", color: "text-green-700" };
    case "spec_decrease":
      return { Icon: ArrowDown, bg: "bg-red-100", color: "text-red-700" };
    case "deprecation":
      return { Icon: Clock, bg: "bg-amber-100", color: "text-amber-700" };
    case "retirement":
      return { Icon: Clock, bg: "bg-gray-100", color: "text-gray-600" };
    case "new_model":
      return { Icon: Plus, bg: "bg-green-100", color: "text-green-700" };
  }
}

export function formatChangeText(event: ChangeEvent): string {
  const fieldLabel = event.field_changed.replace(/_/g, " ");
  if (event.old_value === null || event.new_value === null) {
    return `${fieldLabel}: ${event.new_value ?? event.old_value ?? "—"}`;
  }
  const pct =
    event.percentage_change !== null
      ? ` (${event.percentage_change > 0 ? "+" : ""}${event.percentage_change.toFixed(0)}%)`
      : "";
  return `${fieldLabel}: ${event.old_value} → ${event.new_value}${pct}`;
}

export function timeAgo(isoString: string): string {
  const diffMs = Date.now() - new Date(isoString).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}