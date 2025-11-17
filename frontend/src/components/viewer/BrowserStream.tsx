import { useEffect, useRef } from "react";
import { API_BASE } from "@/lib/api";

export default function BrowserStream() {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ws = new WebSocket(`ws://${API_BASE}/ws/stream`);
    ws.onmessage = (event) => {
      if (imgRef.current) {
        imgRef.current.src = `data:image/png;base64,${event.data}`;
      }
    };
    return () => ws.close();
  }, []);

  return <img ref={imgRef} style={{ width: "100%", height: "100%" }} />;
}
