import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  Users,
  FolderKanban,
  CalendarDays,
  FileText,
  BarChart3,
  Sparkles,
  X,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutGrid, end: true },
  { to: "/teams", label: "Teams", icon: Users },
  { to: "/projects", label: "Projects", icon: FolderKanban },
  { to: "/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/documents", label: "Documents", icon: FileText },
  { to: "/reports", label: "Reports", icon: BarChart3 },
];

const Sidebar = ({ open, onClose, collapsed, onToggleCollapse}) => {
  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/50 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={[
          "fixed inset-y-0 left-0 z-40 flex h-screen w-64 shrink-0 flex-col bg-[#1C1A2B] text-slate-300",
          "transform transition-all duration-200 ease-in-out",
          open ? "translate-x-0" : "-translate-x-full",
          "md:static md:translate-x-0",
          collapsed ? "md:w-20" : "md:w-64",
        ].join(" ")}
      >
        {/* Brand */}
        <div className="flex items-center gap-2.5 px-6 py-6">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7C6CF5]">
            <Sparkles className="h-4 w-4 text-white" strokeWidth={2.5} />
          </div>
          <span
            className={[
              "font-display text-[17px] font-semibold tracking-tight text-white",
              collapsed ? "md:hidden" : "",
            ].join(" ")}
          >
            Taskline
          </span>
          <button
            onClick={onClose}
            className="ml-auto rounded-md p-1 text-slate-400 hover:bg-white/[0.06] hover:text-white md:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 px-3 py-2">
          <p
            className={[
              "px-3 pb-2 pt-2 font-display text-[11px] font-medium uppercase tracking-widest text-slate-500",
              collapsed ? "md:hidden" : "",
            ].join(" ")}
          >
            Workspace
          </p>
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              title={label}
              className={({ isActive }) =>
                [
                  "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150",
                  collapsed ? "md:justify-center md:px-0" : "",
                  isActive
                    ? "bg-white/[0.06] text-white"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-100",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={[
                      "absolute left-0 h-5 w-[3px] rounded-r-full bg-[#7C6CF5] transition-opacity duration-150",
                      isActive ? "opacity-100" : "opacity-0",
                    ].join(" ")}
                  />
                  <Icon
                    className={[
                      "h-[18px] w-[18px] shrink-0",
                      isActive
                        ? "text-[#A79BFA]"
                        : "text-slate-500 group-hover:text-slate-300",
                    ].join(" ")}
                    strokeWidth={2}
                  />
                  <span className={collapsed ? "md:hidden" : ""}>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Collapse toggle (desktop only) */}
        <button
          onClick={onToggleCollapse}
          className="hidden items-center justify-center gap-2 border-t border-white/[0.06] px-4 py-3 text-xs font-medium text-slate-400 hover:bg-white/[0.04] hover:text-slate-100 md:flex"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronsRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronsLeft className="h-4 w-4" />
              Collapse
            </>
          )}
        </button>

        {/* Footer / user */}
        <div className="border-t border-white/[0.06] px-4 py-4">
          <div
            className={[
              "flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-white/[0.04]",
              collapsed ? "md:justify-center md:px-0" : "",
            ].join(" ")}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#7C6CF5]/20 text-xs font-semibold text-[#A79BFA]">
              SS
            </div>
            <div
              className={["min-w-0", collapsed ? "md:hidden" : ""].join(" ")}
            >
              <p className="truncate text-sm font-medium text-slate-200">
                Santosh Sharma
              </p>
              <p className="truncate text-xs text-slate-500">
                santosh@gmail.com
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
