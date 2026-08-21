import { Eye, Wrench, Code2, Mic, Video, Brain, Sparkles } from "lucide-react";

// Capabilities come from the scraper as a free-form string array, not a
// fixed enum — a provider can add a new one at any time. Unknown strings
// fall back to a generic sparkle icon instead of being silently dropped.
const ICON_MAP: Record<string, React.ComponentType<{ size?: number }>> = {
  vision: Eye,
  tool_use: Wrench,
  tools: Wrench,
  structured_output: Code2,
  audio: Mic,
  video: Video,
  reasoning: Brain,
};

type CapabilityIconsProps = {
  capabilities: string[];
};

export function CapabilityIcons({ capabilities }: CapabilityIconsProps) {
  if (!capabilities || capabilities.length === 0) {
    return <span className="text-sm text-gray-400">—</span>;
  }

  return (
    <div className="flex items-center gap-1.5 text-gray-500">
      {capabilities.map((cap) => {
        const Icon = ICON_MAP[cap.toLowerCase()] ?? Sparkles;
        return (
          <span key={cap} title={cap.replace(/_/g, " ")}>
            <Icon size={15} />
          </span>
        );
      })}
    </div>
  );
}