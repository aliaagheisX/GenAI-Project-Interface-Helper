import { Globe, RefreshCw, Maximize2, FileText, ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

type ViewMode = 'browser' | 'file'

interface BrowserHeaderProps {
  url: string
  onUrlChange: (url: string) => void
  onNavigate: () => void
  onFullscreen: () => void
  loading: boolean
  viewMode: ViewMode
  onViewModeChange: (mode: ViewMode) => void
}

export default function BrowserHeader({
  url,
  onUrlChange,
  onNavigate,
  onFullscreen,
  loading,
  viewMode,
  onViewModeChange,
}: BrowserHeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 bg-gradient-to-r from-sky-400/10 via-blue-500/10 to-blue-600/10 backdrop-blur-xl">
      {/* View Mode Dropdown */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2 px-3 py-2 bg-white/5 dark:bg-black/20 border border-white/10 rounded-xl hover:bg-white/10 transition"
        >
          {viewMode === 'browser' ? (
            <Globe className="w-4 h-4 text-sky-400" />
          ) : (
            <FileText className="w-4 h-4 text-sky-400" />
          )}
          <span className="text-sm font-medium capitalize">{viewMode}</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
        </button>

        {dropdownOpen && (
          <div className="absolute top-full left-0 mt-2 w-40 bg-white/95 dark:bg-gray-800 border border-white/10 rounded-xl shadow-lg backdrop-blur-xl z-100 overflow-hidden">
            <button
              onClick={() => {
                onViewModeChange('browser')
                setDropdownOpen(false)
              }}
              className={`w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-white/10 dark:hover:bg-gray-700 transition ${
                viewMode === 'browser' ? 'bg-blue-500/10' : ''
              }`}
            >
              <Globe className="w-4 h-4 text-sky-400" />
              <span>Browser</span>
            </button>
            <button
              onClick={() => {
                onViewModeChange('file')
                setDropdownOpen(false)
              }}
              className={`w-full flex items-center gap-2 px-4 py-2 text-sm hover:bg-white/10 dark:hover:bg-gray-700 transition ${
                viewMode === 'file' ? 'bg-blue-500/10' : ''
              }`}
            >
              <FileText className="w-4 h-4 text-sky-400" />
              <span>File</span>
            </button>
          </div>
        )}
      </div>

      {/* URL Input (only show for browser mode) */}
      {viewMode === 'browser' && (
        <>
          <input
            type="text"
            value={url}
            onChange={(e) => onUrlChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onNavigate()
              }
            }}
            placeholder="Enter URL..."
            className="flex-1 bg-white/5 dark:bg-black/20 border border-white/10 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-sky-400/30 outline-none"
          />
          <button
            onClick={onNavigate}
            disabled={!url.trim() || loading}
            className="p-2 hover:bg-white/10 rounded-xl transition disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 text-sky-400 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </>
      )}

      {/* Fullscreen Button */}
      <button onClick={onFullscreen} className="p-2 hover:bg-white/10 rounded-xl transition">
        <Maximize2 className="w-4 h-4 text-sky-400" />
      </button>
    </div>
  )
}

