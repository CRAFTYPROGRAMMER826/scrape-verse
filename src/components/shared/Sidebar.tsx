"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Table2, Activity } from "lucide-react";

const NAV_ITEMS = [
  { href: "/overview", label: "Overview", icon: LayoutGrid },
  { href: "/comparison", label: "Model comparison", icon: Table2 },
  { href: "/changes", label: "Change feed", icon: Activity },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 shrink-0 border-r border-gray-200 bg-white px-3 py-4">
      <div className="mb-6 flex items-center gap-2 px-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-500">
          <span className="h-2 w-2 rounded-full bg-white" />
        </span>
        <span className="text-sm font-semibold text-gray-900">Inference Radar</span>
      </div>
      <nav className="flex flex-col gap-0.5">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname?.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm transition-colors ${
                active
                  ? "bg-gray-100 font-medium text-gray-900"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Icon size={16} className={active ? "text-accent-600" : ""} />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}