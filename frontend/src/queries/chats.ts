import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";

export interface Chat {
  id: number;
  title: string | null;
}

export function useChats() {
  return useQuery({
    queryKey: ["chats"],
    queryFn: async () => {
      // const res = await api.get<Chat[]>("/api/chats/");
      // return res.data;
      const dummy_chats = [
        { id: 1, title: "Exploring Browser Simple" },
        { id: 2, title: "Exploring Playwright MCP" },
        { id: 3, title: "Exploring GenAI Testing" },
      ];
      return dummy_chats as [Chat]
    },
  });
}
