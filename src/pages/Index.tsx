import { useState } from "react";
import Navbar from "@/components/Navbar";
import MainContent from "@/components/MainContent";
import CodeOutputPanel from "@/components/CodeOutputPanel";
import Footer from "@/components/Footer";
import heroBackground from "@/assets/hero-background.jpg";
import { toast } from "sonner";

interface GenerationConfig {
  prompt: string;
  language: string;
  database: string;
  authentication: boolean;
}

const Index = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCode, setGeneratedCode] = useState<any[]>([]);
  const [showOutput, setShowOutput] = useState(false);

  const handleLogin = () => {
    // Simulate login
    setIsLoggedIn(true);
    toast.success("Successfully logged in!");
  };

  const handleSignup = () => {
    // Simulate signup
    setIsLoggedIn(true);
    toast.success("Account created successfully!");
  };

  const handleGenerate = async (config: GenerationConfig) => {
    setIsGenerating(true);
    setShowOutput(true);
    
    // Simulate API generation with loading delay
    setTimeout(() => {
      setIsGenerating(false);
      toast.success("API generated successfully!");
      
      // Set some sample generated code (in a real app, this would come from API)
      setGeneratedCode([
        {
          name: "server.js",
          type: "file",
          language: "javascript",
          content: `// Generated API for: ${config.prompt}
const express = require('express');
const cors = require('cors');
${config.authentication ? "const jwt = require('jsonwebtoken');" : ""}
${config.database !== 'none' ? `const db = require('./database/${config.database}');` : ""}

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

${config.authentication ? `
// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.sendStatus(401);
  }
  
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};
` : ""}

// Generated API endpoints based on your requirements
app.get('/api/health', (req, res) => {
  res.json({ status: 'API is running', timestamp: new Date() });
});

// Add your custom routes here based on the prompt
// Language: ${config.language}
// Database: ${config.database}
// Authentication: ${config.authentication ? 'Enabled' : 'Disabled'}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(\`🚀 Server running on port \${PORT}\`);
});`
        }
      ]);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Background */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
        <div className="absolute inset-0 bg-gradient-glow opacity-30" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Navbar 
          isLoggedIn={isLoggedIn}
          onLogin={handleLogin}
          onSignup={handleSignup}
        />

        <main className="pt-20">
          {!showOutput ? (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <MainContent 
                onGenerate={handleGenerate}
                isGenerating={isGenerating}
              />
            </div>
          ) : (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
              {/* Back to Generator Button */}
              <div className="mb-6">
                <button
                  onClick={() => setShowOutput(false)}
                  className="text-primary hover:text-primary-glow transition-colors duration-200 text-sm font-medium glow-hover"
                >
                  ← Back to Generator
                </button>
              </div>
              
              {/* Code Output */}
              <div className="h-[calc(100vh-200px)]">
                <CodeOutputPanel 
                  files={generatedCode}
                  isLoading={isGenerating}
                />
              </div>
            </div>
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Index;
