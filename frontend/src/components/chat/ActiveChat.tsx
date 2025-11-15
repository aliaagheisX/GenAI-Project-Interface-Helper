import { useRef, useEffect } from 'react'
import {type Message} from "@/queries/messages"
import MessageRenderer from './messages'

interface ActiveChatProps {
  chatId: number | null
  messages: [Message]
}

export default function ActiveChat({ chatId, messages }: ActiveChatProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <>
        <div
        className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar"
        style={{
            scrollbarWidth: 'thin',
            scrollbarColor: '#365a91 transparent',
            msScrollbarArrowColor: 'transparent',
        }}
        >
        {messages.map((msg, i) => (
            <MessageRenderer key={`msg-${i}`} message={msg} />
        ))}
        <div ref={messagesEndRef} />
        </div>
        
    </>
  )
}

