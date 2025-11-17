import {VSCODE_BASE_URL} from '@/lib/api'

export default function FolderViewer() {
  return (
    <div className="flex-1 flex flex-col bg-gradient-to-br from-blue-500/10 via-sky-400/5 to-indigo-600/10 backdrop-blur-xl">
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-1">
          <iframe
            src={VSCODE_BASE_URL}
            style={{ width: '100%', height: '87vh', border: 'none', }}
            className="w-full rounded-sm"
            title="VSCode"
          ></iframe>
        </div>
      </div>
    </div>
  )
}

