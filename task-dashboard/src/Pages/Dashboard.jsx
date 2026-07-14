import React from "react";
import PageShell from "../components/PageShell";

const Dashboard = () => {
  return (
    <PageShell subtitle="A quick overview of how your workspace is doing today.">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {["Active projects", "Open tasks", "Team members"].map((label) => (
          <div
            key={label}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 font-display text-2xl font-semibold text-slate-900">
              --
            </p>
          </div>
        ))}
      </div>
    </PageShell>
  );
};

export default Dashboard;
