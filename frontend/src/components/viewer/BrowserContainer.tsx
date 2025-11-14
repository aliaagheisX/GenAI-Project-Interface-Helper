import { useState } from 'react'
import BrowserHeader from './BrowserHeader'
import BrowserView from './BrowserView'
import FolderViewer from './FolderViewer'

type ViewMode = 'browser' | 'file'

export default function BrowserContainer() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [viewMode, setViewMode] = useState<ViewMode>('browser')

  const navigate = async () => {
    if (!url.trim() || loading) return
    setLoading(true)
    setTimeout(() => setLoading(false), 1000)
  }

  return (
    <div
      className={`flex flex-col h-full transition-all duration-300 ${
        isFullscreen ? 'fixed inset-0 z-50' : ''
      }`}
    >
      <BrowserHeader
        url={url}
        onUrlChange={setUrl}
        onNavigate={navigate}
        onFullscreen={() => setIsFullscreen(!isFullscreen)}
        loading={loading}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />
      {/* <div className=''> */}
        {viewMode === 'browser' ? <BrowserView url={url} /> : <FolderViewer />}
      {/* </div> */}
    </div>
  )
}

