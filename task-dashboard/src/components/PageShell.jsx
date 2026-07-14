import React from 'react'

const PageShell = ({ subtitle, children }) => {
  return (
     <div>
      <p className="text-sm text-slate-500">{subtitle}</p>

      <div className="mt-6 md:mt-8">
        {children ?? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-8 text-center sm:p-12">
            <p className="text-sm text-slate-400">Content goes here.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default PageShell
