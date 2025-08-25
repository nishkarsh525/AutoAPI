import { Heart, Github, HelpCircle } from "lucide-react";
const Footer = () => {
  return <footer className="glass border-t border-border/20 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
          {/* Made with Love */}
          <div className="flex items-center space-x-2 text-muted-foreground">
            <span className="text-sm">Made with</span>
            <Heart className="h-4 w-4 text-red-500 animate-glow-pulse" />
            <span className="text-sm">using AI</span>
          </div>

          {/* Divider */}
          <div className="hidden md:block h-4 w-px bg-border/30"></div>

          {/* Links */}
          
        </div>

        {/* Copyright */}
        <div className="mt-4 pt-4 border-t border-border/20 text-center">
          <p className="text-xs text-muted-foreground">
            © 2024 AI API Generator. Powered by advanced artificial intelligence.
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;