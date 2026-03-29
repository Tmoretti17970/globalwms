"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: "📊" },
  { label: "Inventory", href: "/inventory", icon: "📦" },
  { label: "Orders", href: "/orders", icon: "📋" },
  { label: "Receiving", href: "/receiving", icon: "🚚" },
  { label: "Shipping", href: "/shipping", icon: "✈️" },
  { label: "Settings", href: "/settings", icon: "⚙️" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 text-slate-200 min-h-screen p-4 flex flex-col">
      <Link href="/" className="text-xl font-bold text-white mb-8 px-3">
        GlobalWMS
      </Link>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "hover:bg-slate-800 text-slate-300"
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-700 pt-4 mt-4 px-3 text-sm text-slate-500">
        GlobalWMS v0.1.0
      </div>
    </aside>
  );
}
