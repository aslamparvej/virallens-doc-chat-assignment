"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Files,
  MessageSquare,
  Settings,
  X,
  Sparkles,
} from "lucide-react";

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "My Documents",
    href: "/documents",
    icon: Files,
  },
  {
    name: "Chat History",
    href: "/chats",
    icon: MessageSquare,
  },
];

const secondaryNavigation = [
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const renderNavigation = (items: typeof navigation) =>
    items.map((item) => {
      const Icon = item.icon;
      const active = isActive(item.href);

      return (
        <Link
          key={item.href}
          href={item.href}
          onClick={onClose}
          className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
            active
              ? "bg-primary-600 text-white shadow-sm shadow-primary-900/20"
              : "text-slate-400 hover:bg-slate-800 hover:text-white"
          }`}
        >
          <Icon size={19} strokeWidth={1.8} />
          <span>{item.name}</span>
        </Link>
      );
    });

  return (
    <>
      {isOpen && (
        <button
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-800 bg-[#111827] text-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex h-16 items-center justify-between border-b border-slate-800 px-5">
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5"
            onClick={onClose}
          >

            <div>
              <h1 className="text-lg font-bold tracking-tight">ViralLens</h1>
              <p className="text-[10px] tracking-widest text-slate-400">
                DOCUMENT INTELLIGENCE
              </p>
            </div>
          </Link>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 lg:hidden"
            aria-label="Close navigation"
          >
            <X size={19} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 space-y-8 overflow-y-auto px-4 py-6">
          <div>
            <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Workspace
            </p>
            <nav className="space-y-1">{renderNavigation(navigation)}</nav>
          </div>

          <div>
            <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Preferences
            </p>
            <nav className="space-y-1">
              {renderNavigation(secondaryNavigation)}
            </nav>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-slate-800 p-4">
          <div className="rounded-xl bg-slate-800/70 p-3">
            <div className="mb-2 flex items-center gap-2">
              <Sparkles size={16} className="text-primary-400" />
              <span className="text-sm font-semibold">
                AI-powered workspace
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Upload your documents and get answers with AI-powered citations.
            </p>
          </div>
          <p className="mt-4 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} ViralLens
          </p>
        </div>
      </aside>
    </>
  );
}
