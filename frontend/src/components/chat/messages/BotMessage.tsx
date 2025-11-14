import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface BotMessageProps {
  content: string
  timestamp: Date
}

export default function BotMessage({ content, timestamp }: BotMessageProps) {
const formattedTime = timestamp instanceof Date
? timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
: '';

  return (
    <div className="flex gap-3 justify-start items-start animate-slide-up">
        <div className="markdown-content">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
        </div>
        <span className="text-xs text-gray-500 mt-1">
          {formattedTime}
        </span>
    </div>
  )
}

