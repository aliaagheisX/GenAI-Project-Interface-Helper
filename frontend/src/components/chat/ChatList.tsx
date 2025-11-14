import { useChats, type Chat } from '@/queries/chats'
import { MessageSquare } from 'lucide-react'

interface ChatListProps {
  currentConversationId: string | null
  onSelectConversation: (id: string | null) => void
  onClose: () => void
}

export default function ChatList({ currentConversationId, onSelectConversation, onClose }: ChatListProps) {
  const { data: chats } = useChats()
  if (!chats) {
    return (
      <div className="flex items-center justify-center text-center text-muted-foreground p-6">
        <div>
          <div className="relative inline-block mb-4">
            <div className="absolute inset-0 blur-2xl bg-gradient-to-r from-blue-400/30 to-blue-500/20 rounded-full" />
            <div className="relative w-16 h-16 flex items-center justify-center rounded-2xl bg-white/10 border border-white/10">
              <MessageSquare className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          <p className="text-sm">No conversations yet</p>
          <p className="text-xs mt-1 text-muted-foreground">Start a new one to begin</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-2">
      {chats?.map((chat: Chat) => {
        const chatIdStr = chat.id.toString()
        const isSelected = currentConversationId === chatIdStr
        return (
          <button
            key={chat.id}
            onClick={() => {
              onSelectConversation(chatIdStr)
              onClose()
            }}
            className={`w-full text-left px-4 py-3 rounded-xl mb-2 transition-all ${
              isSelected
                ? 'bg-gradient-to-r from-blue-500/20 to-sky-500/20 border border-blue-400/30'
                : 'hover:bg-white/5 border border-transparent'
            }`}
          >
            <div className="flex items-center gap-3">
              <MessageSquare className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {chat.title || `Chat ${chat.id}`}
                </p>
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}

