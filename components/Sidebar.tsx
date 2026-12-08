"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  X,
  LayoutDashboard,
  Radio,
  BookOpen,
  FileAudio,
  Map as MapIcon,
  BarChart3,
  Cpu,
  Settings,
} from "lucide-react";
import { Waveform } from "./Waveform";
import { useSidebar } from "./SidebarProvider";

const NAV = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/live", label: "Live Detection", icon: Radio },
  { href: "/species", label: "Species Library", icon: BookOpen },
  { href: "/audio", label: "Audio Files", icon: FileAudio },
  { href: "/map", label: "Map", icon: MapIcon },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/devices", label: "ESP32 Devices", icon: Cpu },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { isOpen, closeSidebar } = useSidebar();

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}
      <aside
        id="sidebar-drawer"
        className={`fixed inset-y-0 left-0 z-50 w-64 shrink-0 border-r border-edge bg-surface flex flex-col h-dvh transition-transform duration-300 lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-5 py-6 flex items-center gap-3 border-b border-edge">
          <Waveform bars={4} heightClass="h-6" />
          <div>
            <div className="font-display text-lg leading-tight text-ink">BirdNET</div>
            <div className="eyebrow leading-tight">Cloud Station</div>
          </div>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeSidebar}
            className="ml-auto flex h-10 w-10 items-center justify-center text-inkDim hover:text-ink transition-colors lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={closeSidebar}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors ${
                  active
                    ? "bg-surface2 text-gold border border-edge"
                    : "text-inkDim hover:text-ink hover:bg-surface2/60 border border-transparent"
                }`}
              >
                <Icon size={17} strokeWidth={1.8} />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="px-5 py-4 border-t border-edge">
          <div className="eyebrow mb-1">Status</div>
          <div className="flex items-center gap-2 text-xs text-sage">
            <span className="w-1.5 h-1.5 rounded-full bg-sage" />
            Listening — 2 of 3 devices online
          </div>
        </div>
      </aside>
    </>
  );
}
