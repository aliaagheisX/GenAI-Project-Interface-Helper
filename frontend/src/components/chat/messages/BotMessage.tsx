import MarkdownMessage from './MarkdownMessage'

interface BotMessageProps {
  content: string
  timestamp: Date
}

export default function BotMessage({ content, timestamp }: BotMessageProps) {
  return (
    <div className="flex gap-3 justify-start items-start animate-slide-up">
                <MarkdownMessage content={content} timestamp={timestamp} />
    </div>
  )
}

