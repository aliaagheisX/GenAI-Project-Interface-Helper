import { type Chat, useDeleteChat } from '@/queries/chats'
import { MessageSquare, Trash2 } from 'lucide-react'

interface ChatListProps {
  chats: Chat[]
  currentChatId: number | null
  onSelectChat: (chat: Chat | null) => void
  onClose: () => void
}

export default function ChatList({ chats, currentChatId, onSelectChat, onClose }: ChatListProps) {
  const deleteChatMutation = useDeleteChat()

  if (chats.length === 0) {
    return (
      <div className="flex items-center justify-center text-center text-muted-foreground p-6">
        <div>
          <div className="relative inline-block mb-4">
            <div className="absolute inset-0 blur-2xl bg-gradient-to-r from-blue-400/30 to-blue-500/20 rounded-full" />
            <div className="relative w-16 h-16 flex items-center justify-center rounded-2xl bg-white/10 border border-white/10">
              <MessageSquare className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          <p className="text-sm">No Chats yet</p>
          <p className="text-xs mt-1 text-muted-foreground">Start a new one to begin</p>
        </div>
      </div>
    )
  }
  return (
    <div className="p-2">
      {chats.map((chat) => {
        const isSelected = currentChatId === chat?.id

        return (
          <div
            key={chat.id}
            className={`w-full flex items-center px-4 py-3 rounded-xl mb-2 transition-all group ${
              isSelected
                ? 'bg-gradient-to-r from-blue-500/20 to-sky-500/20 border border-blue-400/30'
                : 'hover:bg-white/5 border border-transparent'
            }`}
          >
            <button
              onClick={() => {
                onSelectChat(chat)
                onClose()
              }}
              className="flex items-center gap-3 flex-1 min-w-0 focus:outline-none"
              tabIndex={-1}
            >
              <MessageSquare className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground text-left truncate">
                  {chat.title || `Chat ${chat.id}`}
                </p>
              </div>
            </button>
            <button
              aria-label="Delete chat"
              className="ml-2 p-1 rounded hover:bg-red-50 dark:hover:bg-red-900 transition-colors flex-shrink-0"
              onClick={(e) => {
                e.stopPropagation()
                deleteChatMutation.mutate(chat.id)
              }}
              disabled={deleteChatMutation.isPending}
            >
              <Trash2 className="w-4 h-4 text-red-400 group-hover:text-red-500 transition-colors" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
