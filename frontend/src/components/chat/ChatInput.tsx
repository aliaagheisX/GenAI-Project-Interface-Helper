import { Send } from 'lucide-react'

interface ChatInputProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  placeholder?: string
  disabled?: boolean
}

export default function ChatInput({ value, onChange, onSend, placeholder = 'Type your message... (Press Ctrl+Enter to send)', disabled = false }: ChatInputProps) {
  // Handle Ctrl+Enter (or Cmd+Enter on Mac) to submit message
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      onSend()
    }
  }

  return (
    <div className="px-5 pt-3 mb-16">
      <div className="flex gap-3 items-center">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className="flex-1 bg-slate-300 text-black placeholder:text-gray-500 dark:bg-black/20 dark:text-white dark:placeholder:text-gray-400 border border-white/10 rounded-2xl px-5 py-3.5 resize-none focus:ring-2 focus:ring-blue-400/30 outline-none disabled:opacity-50 disabled:cursor-not-allowed"
        />
        <button
          onClick={onSend}
          disabled={disabled || !value.trim()}
          className="w-12 h-12 flex items-center justify-center bg-gradient-to-r from-blue-500 to-sky-500 text-white rounded-full shadow-lg hover:scale-105 transition disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}

