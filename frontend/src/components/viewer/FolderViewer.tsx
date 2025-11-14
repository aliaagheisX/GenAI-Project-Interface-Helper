import { useState } from 'react'
import { File, Folder, FolderOpen, ChevronRight, ChevronDown } from 'lucide-react'

interface FileNode {
  name: string
  type: 'file' | 'folder'
  children?: FileNode[]
}

// Mock file structure - replace with actual data later
const mockFileStructure: FileNode[] = [
  {
    name: 'src',
    type: 'folder',
    children: [
      {
        name: 'components',
        type: 'folder',
        children: [
          { name: 'Button.tsx', type: 'file' },
          { name: 'Input.tsx', type: 'file' },
        ],
      },
      { name: 'App.tsx', type: 'file' },
      { name: 'index.tsx', type: 'file' },
    ],
  },
  {
    name: 'public',
    type: 'folder',
    children: [
      { name: 'favicon.ico', type: 'file' },
      { name: 'logo.png', type: 'file' },
    ],
  },
  { name: 'package.json', type: 'file' },
  { name: 'README.md', type: 'file' },
]

interface FileTreeItemProps {
  node: FileNode
  level: number
}

function FileTreeItem({ node, level }: FileTreeItemProps) {
  const [isOpen, setIsOpen] = useState(false)
  const isFolder = node.type === 'folder'

  return (
    <div>
      <div
        className={`flex items-center gap-2 px-3 py-1.5 hover:bg-white/5 rounded-lg cursor-pointer transition ${
          isFolder ? 'font-medium' : ''
        }`}
        style={{ paddingLeft: `${level * 16 + 12}px` }}
        onClick={() => isFolder && setIsOpen(!isOpen)}
      >
        {isFolder ? (
          <>
            {isOpen ? (
              <ChevronDown className="w-4 h-4 text-sky-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-sky-400" />
            )}
            {isOpen ? (
              <FolderOpen className="w-4 h-4 text-sky-400" />
            ) : (
              <Folder className="w-4 h-4 text-sky-400" />
            )}
          </>
        ) : (
          <>
            <div className="w-4" />
            <File className="w-4 h-4 text-gray-400" />
          </>
        )}
        <span className="text-sm text-foreground">{node.name}</span>
      </div>
      {isFolder && isOpen && node.children && (
        <div>
          {node.children.map((child, index) => (
            <FileTreeItem key={`${child.name}-${index}`} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function FolderViewer() {
  return (
    <div className="flex-1 flex flex-col bg-gradient-to-br from-blue-500/10 via-sky-400/5 to-indigo-600/10 backdrop-blur-xl -z-10">
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-1">
          {mockFileStructure.map((node, index) => (
            <FileTreeItem key={`${node.name}-${index}`} node={node} level={0} />
          ))}
        </div>
      </div>
    </div>
  )
}

