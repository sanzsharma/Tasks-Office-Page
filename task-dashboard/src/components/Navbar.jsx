import React from "react";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, Search, Bell, Plus } from "lucide-react";
import Modal from "./Modal";


const TITLES = {
  "/": "Dashboard",
  "/teams": "Teams",
  "/projects": "Projects",
  "/calendar": "Calendar",
  "/documents": "Documents",
  "/reports": "Reports",
};

const Navbar = ({ onMenuClick }) => {
  const { pathname } = useLocation();
  const [modalOpen, setModalOpen] = useState(false);
  const title = TITLES[pathname] ?? "Taskline";

  return (
    <>
      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-white/80 px-4 py-4 backdrop-blur sm:gap-4 sm:px-6 md:px-8">
        <button
          onClick={onMenuClick}
          className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 md:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <h1 className="min-w-0 flex-1 truncate font-display text-base font-semibold text-slate-900 sm:text-lg">
          {title}
        </h1>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
          <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 sm:flex">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-32 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none lg:w-56"
            />
          </div>

          <button
            className="relative rounded-md p-1.5 text-slate-500 hover:bg-slate-100"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[#7C6CF5]" />
          </button>

          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-1.5 rounded-lg bg-[#7C6CF5] px-2.5 py-1.5 text-sm font-medium text-white hover:bg-[#6C5CE5] sm:px-3"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">New</span>
          </button>

          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#7C6CF5]/20 text-xs font-semibold text-[#6C5CE5]">
            SS
          </div>
        </div>
      </header>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create new"
        footer={
          <>
            <button
              onClick={() => setModalOpen(false)}
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              onClick={() => setModalOpen(false)}
              className="rounded-lg bg-[#7C6CF5] px-4 py-2 text-sm font-medium text-white hover:bg-[#6C5CE5]"
            >
              Create
            </button>
          </>
        }
      >
        <label className="block text-sm font-medium text-slate-700">
          Name
          <input
            type="text"
            placeholder="e.g. Q3 marketing plan"
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#7C6CF5] focus:outline-none focus:ring-1 focus:ring-[#7C6CF5]"
          />
        </label>
      </Modal>
    </>
  );
};

export default Navbar;
