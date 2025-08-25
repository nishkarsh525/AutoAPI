import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  File, 
  Folder, 
  FolderOpen, 
  Copy, 
  Download, 
  Play,
  Eye,
  EyeOff 
} from "lucide-react";
import { toast } from "sonner";

interface FileNode {
  name: string;
  type: "file" | "folder";
  content?: string;
  children?: FileNode[];
  language?: string;
}

interface CodeOutputPanelProps {
  files: FileNode[];
  isLoading?: boolean;
}

const CodeOutputPanel = ({ files, isLoading = false }: CodeOutputPanelProps) => {
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['root']));
  const [showPreview, setShowPreview] = useState(false);

  const toggleFolder = (folderName: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderName)) {
      newExpanded.delete(folderName);
    } else {
      newExpanded.add(folderName);
    }
    setExpandedFolders(newExpanded);
  };

  const handleCopyCode = async () => {
    if (selectedFile?.content) {
      await navigator.clipboard.writeText(selectedFile.content);
      toast.success("Code copied to clipboard!");
    }
  };

  const handleDownload = () => {
    // In a real app, this would trigger a download of all files as a zip
    toast.success("Download started!");
  };

  const renderFileTree = (nodes: FileNode[], level = 0) => {
    return nodes.map((node, index) => (
      <div key={`${node.name}-${index}`} className="select-none">
        <div
          className={`flex items-center space-x-2 py-1 px-2 rounded-md cursor-pointer transition-colors duration-200 glow-hover ${
            selectedFile === node ? 'bg-primary/20 text-primary' : 'hover:bg-muted/50'
          }`}
          style={{ paddingLeft: `${level * 16 + 8}px` }}
          onClick={() => {
            if (node.type === 'file') {
              setSelectedFile(node);
            } else {
              toggleFolder(node.name);
            }
          }}
        >
          {node.type === 'folder' ? (
            expandedFolders.has(node.name) ? (
              <FolderOpen className="h-4 w-4 text-accent" />
            ) : (
              <Folder className="h-4 w-4 text-accent" />
            )
          ) : (
            <File className="h-4 w-4 text-secondary" />
          )}
          <span className="text-sm font-medium">{node.name}</span>
        </div>
        
        {node.type === 'folder' && expandedFolders.has(node.name) && node.children && (
          <div className="animate-slide-up">
            {renderFileTree(node.children, level + 1)}
          </div>
        )}
      </div>
    ));
  };

  const sampleFiles: FileNode[] = files.length > 0 ? files : [
    {
      name: "api",
      type: "folder",
      children: [
        {
          name: "server.js",
          type: "file",
          language: "javascript",
          content: `const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/users', async (req, res) => {
  try {
    // Your code here
    res.json({ users: [] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const { name, email } = req.body;
    // Your code here
    res.json({ message: 'User created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});`
        },
        {
          name: "package.json",
          type: "file",
          language: "json",
          content: `{
  "name": "ai-generated-api",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}`
        }
      ]
    },
    {
      name: "README.md",
      type: "file",
      language: "markdown",
      content: `# AI Generated API

This API was generated using AI and includes:

## Features
- RESTful endpoints
- Error handling
- CORS enabled
- JSON middleware

## Getting Started
1. Install dependencies: \`npm install\`
2. Start the server: \`npm start\`
3. API will be available at http://localhost:3000

## Endpoints
- GET /api/users - Get all users
- POST /api/users - Create a new user
`
    }
  ];

  return (
    <div className="glass rounded-xl overflow-hidden shadow-glass h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border/20">
        <h2 className="text-lg font-semibold text-foreground">Generated Code</h2>
        <div className="flex items-center space-x-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setShowPreview(!showPreview)}
            className="glass-secondary glow-hover"
          >
            {showPreview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={handleCopyCode}
            disabled={!selectedFile}
            className="glass-secondary glow-hover"
          >
            <Copy className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            onClick={handleDownload}
            className="btn-ai glow-primary"
          >
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
        </div>
      </div>

      <div className="flex h-[calc(100%-80px)]">
        {/* File Tree */}
        <div className="w-1/3 border-r border-border/20 p-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">File Structure</h3>
          <ScrollArea className="h-full">
            {isLoading ? (
              <div className="space-y-2 animate-pulse">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-6 bg-muted/30 rounded" />
                ))}
              </div>
            ) : (
              <div className="space-y-1">
                {renderFileTree(sampleFiles)}
              </div>
            )}
          </ScrollArea>
        </div>

        {/* Code Display */}
        <div className="flex-1 p-4">
          {selectedFile ? (
            <div className="h-full flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-foreground">
                  {selectedFile.name}
                </h3>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-muted-foreground px-2 py-1 rounded bg-muted/30">
                    {selectedFile.language}
                  </span>
                  {selectedFile.language === 'javascript' && (
                    <Button size="sm" variant="outline" className="glass-secondary">
                      <Play className="h-3 w-3 mr-1" />
                      Run
                    </Button>
                  )}
                </div>
              </div>
              <ScrollArea className="flex-1">
                <div className="code-block h-full">
                  <pre className="whitespace-pre-wrap text-sm leading-relaxed">
                    {selectedFile.content}
                  </pre>
                </div>
              </ScrollArea>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
              <File className="h-16 w-16 text-muted-foreground/50" />
              <div>
                <h3 className="text-lg font-medium text-foreground mb-2">
                  Select a file to view
                </h3>
                <p className="text-muted-foreground">
                  Choose a file from the tree to see its contents
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CodeOutputPanel;