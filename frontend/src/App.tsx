import { useState, useRef, useEffect } from 'react'
import ChatInterface from '@/components/chat/ChatInterface'
import ChatHistory from '@/components/chat_history/ChatHistory'
import BrowserContainer from '@/components/viewer/BrowserContainer'
import { type Chat } from '@/queries/chats'
import { ThemeProvider } from '@/contexts/ThemeContext'
import './app.css'


function App() {
  const [showHistory, setShowHistory] = useState(false)
  const [browserWidth, setBrowserWidth] = useState(40) // Percentage width, default 50%
  const [isResizing, setIsResizing] = useState(false)
  const [currentChat, setCurrentChat] = useState<Chat | null>(null)
  const resizeRef = useRef<HTMLDivElement>(null)
  
  const handleChatChanges = (chat: Chat) => {
    setCurrentChat(chat)
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return

      const containerWidth = window.innerWidth
      const historyWidth = showHistory ? 320 : 0 // 320px = w-80
      const availableWidth = containerWidth - historyWidth
      const newWidth = ((containerWidth - e.clientX) / availableWidth) * 100

      // Constrain between 20% and 80% of available width
      const constrainedWidth = Math.max(20, Math.min(80, newWidth))
      setBrowserWidth(constrainedWidth)
    }

    const handleMouseUp = () => {
      setIsResizing(false)
    }

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      document.body.style.cursor = 'col-resize'
      document.body.style.userSelect = 'none'
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }
  }, [isResizing, showHistory])

  const handleResizeStart = () => {
    setIsResizing(true)
  }

  return (
    <ThemeProvider>
      <main className="flex h-screen w-screen overflow-hidden relative text-foreground">
        {/* 🌈 Animated background gradient */}
        <div className="fixed inset-0 -z-10 animate-gradient bg-[length:200%_200%] bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-purple-500/10 dark:from-blue-600/10 dark:via-indigo-600/10 dark:to-purple-600/10" />

        {/* 🧩 Left Sidebar - Chat History */}
        <div
          className={`
            ${showHistory ? 'w-80' : 'w-0'}
            transition-all duration-700 ease-in-out overflow-hidden border-r border-blue-950/10 backdrop-blur-md
          `}
        >
          <ChatHistory
            isOpen={showHistory}
            onClose={() => setShowHistory(false)} 
            onSelectChat={handleChatChanges}
            currentChatId={currentChat?.id}
          />
        </div>

        {/* 💬 Middle - Chat Interface */}
        <div className="flex-1 flex flex-col relative backdrop-blur-sm">
          <ChatInterface
            currentChat={currentChat}
            onCreateChat={handleChatChanges}
            onToggleHistory={() => setShowHistory(!showHistory)}
          />
        </div>

        {/* 🔧 Resize Handle */}
        <div
          ref={resizeRef}
          onMouseDown={handleResizeStart}
          className={`
            w-1 bg-blue-950/20 hover:bg-blue-500/40 cursor-col-resize transition-colors
            hidden md:block relative group
            ${isResizing ? 'bg-blue-500/60' : ''}
          `}
          style={{
            cursor: 'col-resize',
          }}
          title="Drag to resize"
          >
          </div>

        {/* 🌐 Right Sidebar - Browser Interface */}
        <div 
          className="backdrop-blur-md hidden md:block"
          style={{
            width: `${browserWidth}%`,
            minWidth: '450px',
            transition: isResizing ? 'none' : 'width 0.2s ease-out'
          }}
          >
          <BrowserContainer />
        </div>
      </main>
    </ThemeProvider>
  )
}

export default App

