import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/axios";

export interface Message {
  id: number;
  role: "human" | "assistant" | "tool" | "thinking" | "system";
  content: string;
  title: string | null;
  chat_id: number | null;
  timestamp: string;
  streaming: boolean | null;
  pending: boolean | null;
}

export function useChatMessages(chatId: number|null) {
  console.log("chatID: ", chatId)
  return useQuery({
    queryKey: ["chatMessages", chatId],
    queryFn: async () => {
      const res = await api.get<Message[]>(`/api/chats/${chatId}/messages`);
      return res.data as Message[];
    },
    enabled: !!chatId, // prevents running when chatId is undefined
  });
}



export function useSendMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({chatId, content}: {chatId: number, content: string}) => {
      const res = await api.post(`/api/chats/${chatId}/messages`, {
        content,
      });

      return res.data as Message[];
    },

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["chatMessages", variables.chatId],
      });
    },
  });
}