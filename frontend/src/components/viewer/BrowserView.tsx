import BrowserStream from "./BrowserStream"
interface BrowserViewProps {
  url: string
}

export default function BrowserView({ url }: BrowserViewProps) {
  return (
    <div className="flex-1 flex flex-col bg-gradient-to-br from-blue-500/10 via-sky-400/5 to-indigo-600/10 backdrop-blur-xl">
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-1">
          <BrowserStream />
        </div>
      </div>
    </div>
  )
}

