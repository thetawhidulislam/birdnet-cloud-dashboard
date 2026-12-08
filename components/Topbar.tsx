import { Search, Bell, UserCircle, Menu } from "lucide-react";
import { useSidebar } from "./SidebarProvider";

export function Topbar({ title, subtitle }: { title: string; subtitle?: string }) {
  const { isOpen, openSidebar } = useSidebar();

  return (
    <header className="flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8 lg:py-5 border-b border-edge bg-base/80 backdrop-blur sticky top-0 z-10">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={isOpen}
          aria-controls="sidebar-drawer"
          onClick={openSidebar}
          className="flex h-10 w-10 shrink-0 items-center justify-center text-inkDim hover:text-ink transition-colors lg:hidden"
        >
          <Menu size={21} strokeWidth={1.8} />
        </button>
        <div className="min-w-0">
          <h1 className="font-display text-xl sm:text-2xl text-ink truncate">{title}</h1>
          {subtitle && <p className="text-sm text-inkDim mt-0.5 truncate">{subtitle}</p>}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1 sm:gap-2 md:gap-4">
        <div className="hidden md:flex items-center gap-2 bg-surface border border-edge rounded-md px-3 py-2 text-sm text-inkDim w-64">
          <Search size={15} />
          <span>Search species, devices…</span>
        </div>
        <button
          type="button"
          aria-label="Search"
          className="flex h-10 w-10 items-center justify-center text-inkDim hover:text-ink transition-colors md:hidden"
        >
          <Search size={19} strokeWidth={1.8} />
        </button>
        <button aria-label="Notifications" className="flex h-10 w-10 items-center justify-center text-inkDim hover:text-ink transition-colors lg:h-auto lg:w-auto">
          <Bell size={19} strokeWidth={1.8} />
        </button>
        <button aria-label="User account" className="flex h-10 w-10 items-center justify-center text-inkDim hover:text-ink transition-colors lg:h-auto lg:w-auto">
          <UserCircle size={22} strokeWidth={1.6} />
        </button>
      </div>
    </header>
  );
}
