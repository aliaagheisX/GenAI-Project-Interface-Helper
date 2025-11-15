import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/axios";

export interface Chat {
  id: number;
  title: string | null;
}

// Fetch all chats
export function useChats() {
  return useQuery({
    queryKey: ["chats"],
    queryFn: async () => {
      const res = await api.get<Chat[]>("/api/chats/");
      return res.data as Chat[];
    },
  });
}

// Create a chat by posting a title to /api/chats/, returns Chat
export function useCreateChat() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (title: string = "Default Chat Title") => {
      const res = await api.post<Chat>("/api/chats/", { title });
      return res.data as Chat;
    },
    onSuccess: () => {
      // Invalidate and refetch chats when a chat is created
      queryClient.invalidateQueries({ queryKey: ["chats"] });
    },
  });
}

// Delete a chat by its id via DELETE /api/chats/{id}
export function useDeleteChat() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/api/chats/${id}`);
    },
    onSuccess: () => {
      // Invalidate and refetch chats when a chat is deleted
      queryClient.invalidateQueries({ queryKey: ["chats"] });
    },
  });
}
