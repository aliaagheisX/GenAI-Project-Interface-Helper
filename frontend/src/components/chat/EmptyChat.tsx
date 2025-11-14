import { Bot } from 'lucide-react'

interface EmptyChatProps {
  title?: string
  description?: string
}

export default function EmptyChat({ title = 'Start a conversation', description = 'Ask me anything' }: EmptyChatProps) {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <div className="relative inline-block mb-4">
          <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-blue-400/30 to-blue-500/20 rounded-full" />
          <div className="relative w-20 h-20 bg-white/10 border border-white/10 rounded-2xl flex items-center justify-center">
            <Bot className="w-10 h-10 text-blue-400" />
          </div>
        </div>
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}

