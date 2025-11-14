import { useState } from "react";
import { Menu } from "lucide-react";
import ChatInput from "./ChatInput";
import ThemeButton from "../ui/ThemeButton";
import ActiveChat from "./ActiveChat";
import LoadingChat from "./LoadingChat";
import EmptyChat from "./EmptyChat";
import { useChatMessages, useSendMessage } from "@/queries/messages";

interface ChatInterfaceProps {
  chatId: string | null;
  onToggleHistory: () => void;
}

export default function ChatInterface({ chatId, onToggleHistory }: ChatInterfaceProps) {
  const [input, setInput] = useState("");

  const { data: messages = [], isLoading } = useChatMessages(chatId);
  const sendMessageMutation = useSendMessage(chatId);

  const sendMessage = () => {
    if (!input.trim()) return;

    const content = input;
    setInput("");

    // Optimistic UI update
    sendMessageMutation.mutate(content);
  };


  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-gradient-to-r from-blue-600/10 via-blue-500/10 to-sky-500/10 backdrop-blur-xl">
        <button onClick={onToggleHistory} className="p-2 hover:bg-white/10 rounded-xl">
          <Menu className="w-5 h-5 text-blue-400" />
        </button>
        <h1 className="text-base font-semibold text-foreground">Agent Chat</h1>
        <ThemeButton />
      </div>

      {isLoading ? <LoadingChat /> : 
        (messages.length === 0) ? <EmptyChat /> : 
          <ActiveChat chatId={chatId} messages={messages} />}
      

      {/* Input */}
      <ChatInput
        value={input}
        onChange={setInput}
        onSend={sendMessage}
        disabled={sendMessageMutation.isPending}
      />
    </div>
  );
}
