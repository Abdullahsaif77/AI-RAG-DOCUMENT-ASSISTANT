
import {
  Menu,
  PanelRight,
  FileText,
  ChevronRight,
  Sparkles,
} from "lucide-react";

import LogoutButton from "../../components/auth/LogoutButton";

interface AppHeaderProps {
  onMenuClick: () => void;
  onSourcesClick: () => void;
}

export default function AppHeader({
  onMenuClick,
  onSourcesClick,
}: AppHeaderProps) {
  return (
    <header className="z-20 flex h-[72px] shrink-0 items-center justify-between border-b border-slate-200/80 bg-white px-4 sm:px-6 lg:px-7">

      {/* Left: Navigation and document information */}
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">

        <button
          onClick={onMenuClick}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-blue-50 hover:text-blue-500 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={20} />
        </button>

        {/* Document */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-500">
            <FileText size={19} />
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-[13px] font-semibold tracking-tight text-slate-800 sm:text-sm">
              Research Paper.pdf
            </h2>

            <p className="mt-0.5 text-[11px] text-slate-400">
              PDF document <span className="mx-1">·</span> 12 pages
            </p>
          </div>
        </div>

        <ChevronRight
          size={16}
          className="hidden shrink-0 text-slate-300 sm:block"
        />

        {/* Conversation title */}
        <div className="hidden min-w-0 items-center gap-2 md:flex">
          <span className="truncate text-xs font-medium text-slate-500">
            New conversation
          </span>
        </div>
      </div>

      {/* Right: Status and actions */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">

        {/* Indexed status */}
        <div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50/70 px-3 py-1.5 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span className="text-[10px] font-semibold text-emerald-700">
            Indexed
          </span>
        </div>

        {/* Sources */}
        <button
          onClick={onSourcesClick}
          className="group flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
          aria-label="Open sources panel"
        >
          <PanelRight size={17} />
          <span className="hidden text-xs font-medium sm:inline">
            Sources
          </span>
        </button>

        {/* Logout */}
        <div className="flex h-9 items-center justify-center rounded-xl border border-slate-200 px-2 transition hover:border-blue-200 hover:bg-blue-50">
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}
