import { Globe } from 'lucide-react'

interface BrowserViewProps {
  url: string
}

export default function BrowserView({ url }: BrowserViewProps) {
  return (
    <div className="flex-1 flex items-center justify-center rounded-t-xl bg-gradient-to-br from-blue-500/10 via-sky-400/5 to-indigo-600/10 backdrop-blur-xl -z-10">
      <div className="text-center space-y-4 p-8">
        <div className="relative inline-block">
          <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-sky-400/30 to-blue-500/20 rounded-full" />
          <div className="relative w-20 h-20 mx-auto bg-white/10 border border-white/10 rounded-2xl flex items-center justify-center">
            <Globe className="w-10 h-10 text-sky-400" />
          </div>
        </div>
        <p className="text-lg font-semibold text-foreground">Browser Session</p>
        <p className="text-sm text-muted-foreground">
          {url ? `Ready to navigate: ${url}` : 'Enter a URL to begin'}
        </p>
      </div>
    </div>
  )
}

