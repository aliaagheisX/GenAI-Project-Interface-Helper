import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/axios";

export interface Message {
  id: number;
  role: "human" | "assistant" | "tool" | "system";
  content: string;
  title: string | null;
  chat_id: string | null;
  timestamp: Date;
}

export function useChatMessages(chatId: string|null) {
  return useQuery({
    queryKey: ["chatMessages", chatId],
    queryFn: async () => {
      // const res = await api.get<Message[]>(`/api/chats/${chatId}/messages`);
      // return res.data;
      const dummy_messages =  [
        { id: 1, role: "human", content: "Hello, how are you?", title: null, chat_id: "1", timestamp: new Date() },
        { id: 2, role: "tool", content: "I'm a tool that can help you with your questions.", title: "Thinking", chat_id: 1, timestamp: new Date() },
        { id: 3, role: "assistant", content: "I'm good, thank you!", title: null, chat_id: "1", timestamp: new Date() },
        { id: 3, role: "human", content: "What is your name?", title: null, chat_id: "1", timestamp: new Date() },
        { id: 4, role: "assistant", content: "My name is John Doe", title: null, chat_id: "1", timestamp: new Date() },
      ]
      return dummy_messages as [Message]
    },
    enabled: !!chatId, // prevents running when chatId is undefined
  });
}



export function useSendMessage(chatId: string | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (content: string) => {
      // const res = await api.post(`/api/chats/${chatId}/messages`, {
      //   content,
      // });

      // return res.data as [Message];
      const dummy_messages = [
        {id : 111, role: "human", content: content, chat_id: chatId, timestamp: new Date() },
        { id: 211, role: "tool", content: "I'm a tool that can help you with your questions.", title: "Thinking", chat_id: chatId, timestamp: new Date() },
        { id: 311, role: "assistant", content: "I'm good, thank you!", title: null, chat_id: chatId, timestamp: new Date() },
      ]
      return dummy_messages as [Message]
    },

    onSuccess: () => {
      // Refresh messages after sending
      queryClient.invalidateQueries({
        queryKey: ["chatMessages", chatId],
      });
    },
  });
}