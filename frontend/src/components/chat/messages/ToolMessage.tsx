import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface ToolMessageProps {
  title: string
  content: string
  defaultOpen?: boolean
}

export default function ToolMessage({ title, content, defaultOpen = false }: ToolMessageProps) {
  const [open, setOpen] = useState<boolean>(defaultOpen)
  const [maxHeight, setMaxHeight] = useState<string>('0px')
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    // Measure content height to enable smooth slide animation
    const measured = el.scrollHeight
    if (open) {
      // Set to measured height when opening
      requestAnimationFrame(() => {
        setMaxHeight(`${measured}px`)
      })
    } else {
      // Set to 0 when closing
      setMaxHeight('0px')
    }
  }, [open, content])

  // Initialize height on mount if defaultOpen is true
  useEffect(() => {
    if (defaultOpen) {
      const el = contentRef.current
      if (!el) return
      // Use setTimeout to ensure DOM is rendered
      setTimeout(() => {
        const measured = el.scrollHeight
        setMaxHeight(`${measured}px`)
      }, 0)
    }
  }, [defaultOpen])

  return (
    <div className="flex flex-col gap-2 animate-slide-up">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center rounded-xl justify-between px-3 pt-2 pb-1 glass hover:bg-white/10 transition text-sm"
      >
        <div className="flex items-center gap-2">
          <span className="font-medium dark:text-white/50 text-black/50">{title}</span>
        </div>
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      <div
        style={{ maxHeight }}
        className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
      >
        <div ref={contentRef} className="markdown-content mt-1 opacity-70 px-2 mx-2 border-l-2">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
        </div>
      </div>
    </div>
  )
}
