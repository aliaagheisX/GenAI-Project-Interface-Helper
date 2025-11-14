import { X, Plus } from 'lucide-react'
import { useChats, type Chat } from '@/queries/chats'
import ChatList from './ChatList'

interface Props {
  isOpen: boolean
  onClose: () => void
  onSelectChat: (id: string | null) => void
  currentChatId: string | null
  initialChats?: Chat[]
}

export default function ChatHistory({  onClose, onSelectChat, currentChatId }: Props) {
  const {data: chats = [], isLoading, error} = useChats()


  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-blue-600/10 via-blue-500/10 to-indigo-500/10 backdrop-blur-xl">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-white/10">
        <h2 className="text-base font-semibold text-foreground">Chat History</h2>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl">
          <X className="w-5 h-5 text-blue-400" />
        </button>
      </div>

      {/* New Chat */}
      <div className="p-4 border-b border-white/10">
        <button
          onClick={() => {
            onSelectChat(null)
            onClose()
          }}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 via-sky-500 to-blue-600 text-white px-4 py-3 rounded-xl shadow-lg hover:scale-105 transition"
        >
          <Plus className="w-5 h-5" />
          New Chat
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {isLoading && (
          <div className="flex items-center justify-center p-6">
            <p className="text-sm text-muted-foreground">Loading chats...</p>
          </div>
        )}

        {error && (
          <div className="flex items-center justify-center p-6">
            <p className="text-sm text-red-400">{error.message}</p>
          </div>
        )}

        {!isLoading && !error && (
          <ChatList
            chats={chats}
            currentChatId={currentChatId}
            onSelectChat={onSelectChat}
            onClose={onClose}
          />
        )}
      </div>
    </div>
  )
}
