import { useState, useCallback } from "react";
import {API_BASE_URL} from '../lib/api'

type Role = "assistant" | "thinking"; 
interface ChunkedMessage {
    role: Role,
    content: string
}
interface CallBackArgs {
    chatId: number;
    content: string;
    onChunk: (chunk: ChunkedMessage) => void;
    onDone?: () => void;
}
type StreamedMessages = Partial<Record<Role, string>>;

export function useChatStream() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamedMessages, setStreamedMessages] = useState<StreamedMessages>({})

  const streamMessage = useCallback(
    async ({ chatId, content, onChunk, onDone}: CallBackArgs) => {
      setIsStreaming(true);

      const response = await fetch(`${API_BASE_URL}/api/chats/${chatId}/messages/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (!response.body) return;

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const text = decoder.decode(value, { stream: true });

        // SSE sends:  data: {...}\n\n
        const lines = text.split("\n");
        for (const line of lines) {
          if (!line.startsWith("data:")) continue;

          const payload = line.replace("data:", "").trim();

          if (payload === "[DONE]") {
            onDone?.();
            setIsStreaming(false);
            setStreamedMessages({})
            return;
          }

          try {
            const chunk = JSON.parse(payload) as ChunkedMessage;
            setStreamedMessages(prev => ({
                ...prev,
                [chunk.role]: (prev[chunk.role] || "") + chunk.content
              }));
            onChunk(chunk as ChunkedMessage);
          } catch (e) {}
        }
      }

      setIsStreaming(false);
    },
    []
  );

  return { streamMessage, isStreaming, streamedMessages };
}
