"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Users,
  Download,
  FileDown,
  Settings,
  LogOut,
  ChevronRight,
} from "lucide-react";

const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/resources", label: "Resources", icon: FileText },
  { href: "/admin/downloads", label: "Downloads", icon: FileDown },
  { href: "/admin/promoters", label: "Promoters", icon: Users },
  { href: "/admin/contacts", label: "Enquiries", icon: Download },
  { href: "/admin/contact-settings", label: "Contact Settings", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    window.location.href = "/admin/login";
  };

  return (
    <aside
      className="fixed top-16 left-0 h-[calc(100vh-4rem)] w-60 flex flex-col z-40 shadow-2xl"
      style={{ background: "#0a1535" }}
    >
      <div className="px-5 py-6 border-b border-white/10">
        <p className="text-yellow-400 text-xs font-black uppercase tracking-widest">Admin Portal</p>
        <p className="text-gray-400 text-xs mt-1">North Maritime</p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {links.map(({ href, label, icon: Icon, exact }) => {
          const active = isActive(href, exact);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                active
                  ? "bg-yellow-400 text-brand-950 font-black shadow-lg"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={18} className={active ? "text-brand-950" : "text-gray-400 group-hover:text-white"} />
              <span className="text-sm">{label}</span>
              {active && <ChevronRight size={14} className="ml-auto" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-500 hover:text-white transition-colors font-semibold"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </aside>
  );
}
