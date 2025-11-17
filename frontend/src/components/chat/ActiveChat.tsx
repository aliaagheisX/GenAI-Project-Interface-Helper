import { useRef, useEffect } from 'react'
import {type Message} from "@/queries/messages"
import MessageRenderer from './messages'

interface ActiveChatProps {
  chatId: number | null
  messages: Message[]
  streaming: boolean | null
}

export default function ActiveChat({ chatId, messages, streaming }: ActiveChatProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({behavior: 'smooth'})
  }, [])

  useEffect(() => {
    const el = containerRef.current;
    if(!el) return;

    const isNearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 250;
    if (isNearBottom) {
      messagesEndRef.current?.scrollIntoView({ behavior: streaming ? 'auto' : 'smooth' });
    } 
  }, [messages, streaming]);

  return (
    <>
        <div
        className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar"
        ref={containerRef}
        style={{
            scrollbarWidth: 'thin',
            scrollbarColor: '#365a91 transparent',
            msScrollbarArrowColor: 'transparent',
        }}
        >
        {messages.map((msg) => (
            <MessageRenderer key={`msg-${msg.id}`} message={msg} />
        ))}
        <div ref={messagesEndRef} />
        </div>
        
    </>
  )
}

