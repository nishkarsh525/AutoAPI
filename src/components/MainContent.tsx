import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Zap, Database, Shield, Code2 } from "lucide-react";
import { toast } from "sonner";

interface MainContentProps {
  onGenerate: (config: GenerationConfig) => void;
  isGenerating?: boolean;
}

interface GenerationConfig {
  prompt: string;
  language: string;
  database: string;
  authentication: boolean;
}

const MainContent = ({ onGenerate, isGenerating = false }: MainContentProps) => {
  const [prompt, setPrompt] = useState("");
  const [language, setLanguage] = useState("");
  const [database, setDatabase] = useState("");
  const [authentication, setAuthentication] = useState(false);

  const languages = [
    { value: "javascript", label: "Node.js + Express", icon: "🟨" },
    { value: "python", label: "Python + FastAPI", icon: "🐍" },
    { value: "typescript", label: "TypeScript + Express", icon: "🔷" },
    { value: "go", label: "Go + Gin", icon: "🐹" },
    { value: "rust", label: "Rust + Actix", icon: "🦀" },
    { value: "java", label: "Java + Spring Boot", icon: "☕" },
  ];

  const databases = [
    { value: "postgresql", label: "PostgreSQL", icon: "🐘" },
    { value: "mysql", label: "MySQL", icon: "🐬" },
    { value: "mongodb", label: "MongoDB", icon: "🍃" },
    { value: "sqlite", label: "SQLite", icon: "📄" },
    { value: "redis", label: "Redis", icon: "🔴" },
    { value: "none", label: "No Database", icon: "⚡" },
  ];

  const handleGenerate = () => {
    if (!prompt.trim()) {
      toast.error("Please enter a description for your API");
      return;
    }
    
    if (!language) {
      toast.error("Please select a programming language");
      return;
    }

    if (!database) {
      toast.error("Please select a database option");
      return;
    }

    onGenerate({
      prompt: prompt.trim(),
      language,
      database,
      authentication
    });
  };

  const examplePrompts = [
    "Create a REST API for a task management application with CRUD operations",
    "Build an e-commerce API with product catalog, shopping cart, and order management",
    "Generate a social media API with user profiles, posts, and comments",
    "Create a blog API with articles, categories, and user authentication"
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4 animate-slide-up">
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-primary rounded-full text-primary-foreground animate-float">
          <Sparkles className="h-5 w-5" />
          <span className="text-sm font-medium">AI-Powered API Generation</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-foreground">
          Generate Your API
          <span className="bg-gradient-primary bg-clip-text text-transparent"> Instantly</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Describe your API requirements and let AI generate production-ready code with your preferred tech stack.
        </p>
      </div>

      {/* Configuration Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Input Section */}
        <Card className="glass glow-hover">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Code2 className="h-5 w-5 text-primary" />
              <span>API Description</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="prompt" className="text-sm font-medium">
                Describe your API requirements
              </Label>
              <Textarea
                id="prompt"
                placeholder="e.g., Create a REST API for a blog with posts, comments, and user authentication..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="mt-2 min-h-[120px] glass-secondary resize-none"
                disabled={isGenerating}
              />
            </div>
            
            <div>
              <Label className="text-sm font-medium mb-2 block">
                Quick Examples
              </Label>
              <div className="grid gap-2">
                {examplePrompts.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => setPrompt(example)}
                    disabled={isGenerating}
                    className="text-left p-3 rounded-lg glass-secondary hover:bg-primary/10 transition-colors duration-200 text-sm glow-hover"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Configuration Section */}
        <Card className="glass glow-hover">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-secondary" />
              <span>Tech Stack Configuration</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Language Selection */}
            <div>
              <Label className="text-sm font-medium mb-3 block">
                Programming Language & Framework
              </Label>
              <Select value={language} onValueChange={setLanguage} disabled={isGenerating}>
                <SelectTrigger className="glass-secondary">
                  <SelectValue placeholder="Choose your language..." />
                </SelectTrigger>
                <SelectContent className="glass border-border/20">
                  {languages.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                      <span className="flex items-center space-x-2">
                        <span>{lang.icon}</span>
                        <span>{lang.label}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Database Selection */}
            <div>
              <Label className="text-sm font-medium mb-3 block flex items-center space-x-2">
                <Database className="h-4 w-4 text-accent" />
                <span>Database</span>
              </Label>
              <Select value={database} onValueChange={setDatabase} disabled={isGenerating}>
                <SelectTrigger className="glass-secondary">
                  <SelectValue placeholder="Choose your database..." />
                </SelectTrigger>
                <SelectContent className="glass border-border/20">
                  {databases.map((db) => (
                    <SelectItem key={db.value} value={db.value}>
                      <span className="flex items-center space-x-2">
                        <span>{db.icon}</span>
                        <span>{db.label}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Authentication Toggle */}
            <div className="flex items-center justify-between p-4 glass-secondary rounded-lg">
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-accent" />
                <div>
                  <Label className="text-sm font-medium">Authentication</Label>
                  <p className="text-xs text-muted-foreground">
                    Include JWT-based user authentication
                  </p>
                </div>
              </div>
              <Switch
                checked={authentication}
                onCheckedChange={setAuthentication}
                disabled={isGenerating}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Generate Button */}
      <div className="flex justify-center pt-6">
        <Button
          onClick={handleGenerate}
          disabled={isGenerating || !prompt.trim() || !language || !database}
          size="lg"
          className="btn-ai glow-primary px-8 py-3 text-lg font-semibold min-w-[200px]"
        >
          {isGenerating ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-current mr-2" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5 mr-2" />
              Generate API
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default MainContent;