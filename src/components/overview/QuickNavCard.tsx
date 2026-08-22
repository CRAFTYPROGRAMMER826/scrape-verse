import Link from "next/link";
import { LucideIcon } from "lucide-react";

type QuickNavCardProps = {
  href: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
};

export function QuickNavCard({ href, icon: Icon, title, subtitle }: QuickNavCardProps) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-gray-300 hover:bg-gray-50"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100">
        <Icon size={16} className="text-gray-600" />
      </span>
      <div>
        <p className="text-sm font-medium text-gray-900">{title}</p>
        <p className="text-xs text-gray-500">{subtitle}</p>
      </div>
    </Link>
  );
}