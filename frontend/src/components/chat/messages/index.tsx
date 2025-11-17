import HumanMessage from './HumanMessage'
import BotMessage from './BotMessage'
import ToolMessage from './ToolMessage'
import ThinkingMesssage from './ThinkingMessage'
import { type Message } from "@/queries/messages"


interface MessageRendererProps {
  message: Message
}

export default function MessageRenderer({ message }: MessageRendererProps) {
  switch (message.role) {
    case 'human':
      return <HumanMessage content={message.content} timestamp={message.timestamp} />
    case 'assistant':
      return <BotMessage content={message.content} timestamp={message.timestamp} />
    case 'thinking':
      return <ThinkingMesssage content={message.content} defaultOpen={message.streaming || false}/>
    case 'tool':
      return (
        <ToolMessage
          title={message.title || 'Tool'}
          content={message.content}
          defaultOpen={message.streaming || false}
        />
      )
    case 'system':
      return <BotMessage content={message.content} timestamp={message.timestamp} />
    default:
      return null
  }
}

