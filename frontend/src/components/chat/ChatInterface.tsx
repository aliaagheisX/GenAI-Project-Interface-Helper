import { useState, useRef } from "react";
import { Menu } from "lucide-react";
import ChatInput from "./ChatInput";
import ThemeButton from "../ui/ThemeButton";
import ActiveChat from "./ActiveChat";
import LoadingChat from "./LoadingChat";
import EmptyChat from "./EmptyChat";
import { useChatMessages, useSendMessage, type Message } from "../../queries/messages";
import { useCreateChat, type Chat } from '@/queries/chats'
import { useChatStream } from '../../hooks/useChatStream'
import { useQueryClient } from "@tanstack/react-query"; // import query client

interface ChatInterfaceProps {
  currentChat: Chat | null;
  onToggleHistory: () => void;
  onCreateChat: (chat: Chat | null) => void
}

export default function ChatInterface({ currentChat, onCreateChat, onToggleHistory }: ChatInterfaceProps) {
  const [input, setInput] = useState("");
  const [pendingUserMessage, setPendingUserMessage] = useState<string | null>(null);
  const { data: messages = [], isLoading } = useChatMessages(currentChat?.id);
  const sendMessageMutation = useSendMessage();
  const createChatMutation = useCreateChat();
  const { streamMessage, isStreaming, streamedMessages } = useChatStream();
  const animationRef = useRef<NodeJS.Timeout | null>(null);
  const queryClient = useQueryClient(); // instantiate query client

  // Prepares new streamed assistant/thinking messages with 'streaming' annotation if in progress.
  const newMessages: Message[] = Object.entries(streamedMessages).map(([role, content], index) => (
    {
      id: messages.length + index + 1337, // avoid conflicting keys
      role,
      content,
      chat_id: currentChat?.id ?? null,
      timestamp: new Date().toISOString().replace("Z", ""),
      streaming: isStreaming // custom prop for streaming state
    } as Message
  ));

  // Pending user message: shows the message instantly in UI as if sent
  const userMessage: Message | null = pendingUserMessage
    ? {
        id: messages.length + 1,
        role: "human",
        content: pendingUserMessage,
        chat_id: currentChat?.id ?? null,
        timestamp: new Date().toISOString().replace("Z", ""),
        pending: true
      } as Message
    : null;

  const sendMessage = async () => {
    if (!input.trim()) return;

    let chatId = currentChat?.id;
    let newChat: Chat | null = null;

    // Optimistically show user message
    setPendingUserMessage(input);

    // Create chat if needed
    if (!chatId) {
      newChat = await createChatMutation.mutateAsync(input);
      chatId = newChat.id;
    }
  
    const content = input;
    setInput("");
  
    // Send the message
    streamMessage({
      chatId, 
      content,
      onChunk: (chunk) => {},
      onDone: () => {
        // Remove pending user message after response is done
        setPendingUserMessage(null);
        // Invalidate messages to update after streaming
        if (chatId) {
          queryClient.invalidateQueries({
            queryKey: ["chatMessages", chatId],
          });
        }
      },
    });

    if (newChat) onCreateChat(newChat);
  };

  // Compose the message list to render:
  const allMessages: Message[] = [
    ...messages,
    ...(userMessage ? [userMessage] : []),
    ...newMessages
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 mx-5 mt-5 rounded-full bg-gradient-to-r from-blue-600/10 via-blue-500/10 to-sky-500/10 backdrop-blur-xl">
        <button onClick={onToggleHistory} className="p-2 hover:bg-white/10 rounded-xl">
          <Menu className="w-5 h-5 text-blue-400" />
        </button>
        <h1 className="text-base font-semibold text-foreground">{currentChat?.title || "Agent Chat"}</h1>
        <ThemeButton />
      </div>

      {isLoading ? (
        <LoadingChat />
      ) : (
        messages.length === 0 && !userMessage
          ? <EmptyChat />
          : <ActiveChat chatId={currentChat?.id} messages={allMessages} streaming={isStreaming} />
      )}

      {/* Input */}
      <ChatInput
        value={input}
        onChange={setInput}
        onSend={sendMessage}
        disabled={sendMessageMutation.isPending || createChatMutation.isPending || isStreaming}
      />
    </div>
  );
}
