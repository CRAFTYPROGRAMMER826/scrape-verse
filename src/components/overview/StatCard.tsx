type StatCardProps = {
  label: string;
  value: string | number;
  emphasis?: "default" | "danger";
};

export function StatCard({ label, value, emphasis = "default" }: StatCardProps) {
  return (
    <div className="rounded-lg bg-gray-100 p-4">
      <p className="mb-1 text-sm text-gray-500">{label}</p>
      <p
        className={`text-2xl font-medium ${
          emphasis === "danger" ? "text-red-600" : "text-gray-900"
        }`}
      >
        {value}
      </p>
    </div>
  );
}