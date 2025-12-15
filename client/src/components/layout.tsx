import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/">
            <a className="text-2xl font-bold tracking-tighter flex items-center gap-2">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
                <path d="M4 4H16L4 28V4Z" fill="currentColor"/>
                <path d="M18 4H28L22 16H18V4Z" fill="currentColor"/>
                <path d="M22 18H27L22 28V18Z" fill="currentColor"/>
              </svg>
              FORMIC
            </a>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="/core">
              <a className={cn("hover:text-primary transition-colors", location === "/core" ? "text-primary" : "text-muted-foreground")}>
                CORE
              </a>
            </Link>
            <Link href="/cortex">
              <a className={cn("hover:text-primary transition-colors", location === "/cortex" ? "text-primary" : "text-muted-foreground")}>
                CORTEX
              </a>
            </Link>
          </nav>

          <button className="bg-primary text-background px-6 py-2 text-sm font-bold hover:bg-white hover:text-background transition-colors uppercase">
            Get a Quote
          </button>
        </div>
      </header>
      
      <main className="flex-1 pt-20">
        {children}
      </main>

      <footer className="border-t border-white/10 bg-background py-12 mt-20">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-muted-foreground text-sm">
            © 2025 Formic. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm font-medium">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
