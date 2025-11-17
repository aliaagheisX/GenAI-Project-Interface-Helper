import { User } from 'lucide-react'
import MarkdownMessage from './MarkdownMessage'

interface HumanMessageProps {
  content: string
  timestamp: Date
}

export default function HumanMessage({ content, timestamp }: HumanMessageProps) {
  // Format timestamp, e.g. as 12:34 PM or a localized short time.
  return (
    <div className="flex gap-3 justify-end items-end animate-slide-up">
      <div className="relative max-w-[75%] min-w-[45%] rounded-2xl px-5 py-3.5 backdrop-blur-xl bg-gradient-to-r from-blue-500/60 to-sky-500/60 text-white shadow-lg">
        <MarkdownMessage content={content} timestamp={timestamp} />
      </div>
      <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center">
        <User className="w-5 h-5 text-indigo-400" />
      </div>
    </div>
  )
}

