import { Globe, FileText } from 'lucide-react'
import { useState } from 'react'

type ViewMode = 'browser' | 'file'

interface BrowserHeaderProps {
  viewMode: ViewMode
  onViewModeChange: (mode: ViewMode) => void
}

export default function BrowserHeader({ viewMode, onViewModeChange }: BrowserHeaderProps) {
  const toggleMode = () => {
    onViewModeChange(viewMode === 'browser' ? 'file' : 'browser')
  }

  return (
    <div className="flex items-center gap-3 px-5 py-4 mx-2 my-5 rounded-full bg-white/5 dark:bg-black/20 backdrop-blur-sm">
      
      {/* Toggle Switch */}
      <button
        onClick={toggleMode}
        className="flex items-center gap-3 px-4 py-2 bg-white/10 dark:bg-black/30 border border-white/20 rounded-xl hover:bg-white/20 transition"
      >
        {viewMode === 'browser' ? (
          <>
            <Globe className="w-4 h-4 text-sky-400" />
            <span className="text-sm font-medium">Browser</span>
          </>
        ) : (
          <>
            <FileText className="w-4 h-4 text-sky-400" />
            <span className="text-sm font-medium">File</span>
          </>
        )}
      </button>

      <h3 className="text-lg text-center w-full font-semibold">Viewer</h3>
    </div>
  )
}
