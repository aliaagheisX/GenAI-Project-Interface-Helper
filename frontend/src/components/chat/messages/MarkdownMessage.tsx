import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { gruvboxDark } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function MarkdownMessage({ content, timestamp }: { content: string, timestamp: Date }) {
  const fixed = content.replace(/\\n/g, "\n"); // convert literal "\n" to real newlines
  // fix date by enforce UTC time by adding +"Z"
  const formattedTime = new Date(timestamp + "Z").toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  console.log(timestamp)
  return (
    <div className="markdown-content">
      <Markdown
        remarkPlugins={[remarkGfm]} 
        components={{
          code({ children, className, ...props }) {
            const match = /language-(\w+)/.exec(className || "");
            return match ? (
              <SyntaxHighlighter
                {...props}
                style={gruvboxDark}
                language={match[1]}
              >
                {String(children).trim()}
              </SyntaxHighlighter>
            ) : (
              <code className={className} {...props}>
                {children}
              </code>
            );
          },
        }}
      >
        {fixed}
      </Markdown>
      <div className="text-right opacity-50 text-sm">
          {formattedTime}
        </div>
    </div>
  );
}
