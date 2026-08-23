type StatusBadgeProps = {
  status: string | null;
};

const STATUS_STYLES: Record<string, string> = {
  active: "bg-green-100 text-green-800",
  deprecated: "bg-amber-100 text-amber-800",
  retired: "bg-gray-100 text-gray-600",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  if (!status) {
    return <span className="text-sm text-gray-400">—</span>;
  }

  const style = STATUS_STYLES[status.toLowerCase()] ?? "bg-gray-100 text-gray-600";

  return (
    <span
      className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide ${style}`}
    >
      {status}
    </span>
  );
}