import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LogIn, Menu, X, History, Code, Sparkles } from "lucide-react";
interface NavbarProps {
  isLoggedIn?: boolean;
  onLogin?: () => void;
  onSignup?: () => void;
}
const Navbar = ({
  isLoggedIn = false,
  onLogin,
  onSignup
}: NavbarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navItems = [{
    label: "About",
    href: "#about"
  }, {
    label: "Contact",
    href: "#contact"
  }, {
    label: "Pricing",
    href: "#pricing"
  }];
  const loggedInItems = [{
    label: "History",
    href: "#history",
    icon: History
  }];
  return <nav className="glass fixed top-0 left-0 right-0 z-50 border-b border-border/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Code className="h-8 w-8 text-primary animate-glow-pulse" />
              <Sparkles className="h-4 w-4 text-accent absolute -top-1 -right-1" />
            </div>
            <span className="text-xl gradient-text font-bold text-justify">AutoAPI</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {navItems.map(item => <a key={item.label} href={item.href} className="text-muted-foreground hover:text-primary transition-colors duration-200 glow-hover">
                  {item.label}
                </a>)}
              
              {isLoggedIn && loggedInItems.map(item => <a key={item.label} href={item.href} className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors duration-200 glow-hover">
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </a>)}

              {/* Auth Buttons */}
              {!isLoggedIn ? <div className="flex items-center space-x-3">
                  
                  <Button onClick={onSignup} className="btn-ai glow-primary">
                    Sign Up
                  </Button>
                </div> : <Button variant="outline" className="glass-secondary glow-hover">
                  Dashboard
                </Button>}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="glow-hover">
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && <div className="md:hidden animate-slide-up">
            <div className="px-2 pt-2 pb-3 space-y-1 glass-secondary rounded-lg mt-2">
              {navItems.map(item => <a key={item.label} href={item.href} className="block px-3 py-2 text-muted-foreground hover:text-primary transition-colors duration-200 rounded-md glow-hover">
                  {item.label}
                </a>)}
              
              {isLoggedIn && loggedInItems.map(item => <a key={item.label} href={item.href} className="flex items-center space-x-2 px-3 py-2 text-muted-foreground hover:text-primary transition-colors duration-200 rounded-md glow-hover">
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </a>)}

              <div className="pt-4 border-t border-border/20">
                {!isLoggedIn ? <div className="space-y-2">
                    <Button variant="ghost" onClick={onLogin} className="w-full justify-start glow-hover">
                      <LogIn className="h-4 w-4 mr-2" />
                      Login
                    </Button>
                    <Button onClick={onSignup} className="w-full btn-ai glow-primary">
                      Sign Up
                    </Button>
                  </div> : <Button variant="outline" className="w-full glass-secondary glow-hover">
                    Dashboard
                  </Button>}
              </div>
            </div>
          </div>}
      </div>
    </nav>;
};
export default Navbar;