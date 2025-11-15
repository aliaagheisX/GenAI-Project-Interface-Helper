import { useState } from "react";
import { Menu } from "lucide-react";
import ChatInput from "./ChatInput";
import ThemeButton from "../ui/ThemeButton";
import ActiveChat from "./ActiveChat";
import LoadingChat from "./LoadingChat";
import EmptyChat from "./EmptyChat";
import { useChatMessages, useSendMessage } from "@/queries/messages";
import { useCreateChat, type Chat } from '@/queries/chats'

interface ChatInterfaceProps {
  currentChat: Chat | null;
  onToggleHistory: () => void;
  onCreateChat: (chat: Chat | null) => void
}

export default function ChatInterface({ currentChat, onCreateChat, onToggleHistory }: ChatInterfaceProps) {
  const [input, setInput] = useState("");
  const { data: messages = [], isLoading } = useChatMessages(currentChat?.id);
  const sendMessageMutation = useSendMessage();
  const createChatMutation = useCreateChat();


  const sendMessage = async () => {
    if (!input.trim()) return;
  
    let chatId = currentChat?.id;
    let newChat: null|Chat = null;
  
    // If there's no active chat, create one first
    if (!chatId) {
      newChat = await createChatMutation.mutateAsync(input);
      chatId = newChat.id;
    }
  
    const content = input;
    setInput("");
  
    // Send the message
    await sendMessageMutation.mutateAsync({
      chatId,
      content,
    });

    if(newChat)
      onCreateChat(newChat)
  };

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

      {isLoading ? <LoadingChat /> : 
        (messages.length === 0) ? <EmptyChat /> : 
          <ActiveChat chatId={currentChat?.id} messages={messages} />}
      

      {/* Input */}
      <ChatInput
        value={input}
        onChange={setInput}
        onSend={sendMessage}
        disabled={sendMessageMutation.isPending || createChatMutation.isPending}
      />
    </div>
  );
}
