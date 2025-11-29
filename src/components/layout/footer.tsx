import Link from 'next/link';
import { Code, Bot, Mail, MessageSquare } from 'lucide-react';
import { navLinks } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/95">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 font-headline text-lg font-bold">
              <Code className="h-6 w-6 text-primary" />
              <span>XFUSE</span>
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              We build digital experiences that grow your business.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-2">
            <div className="flex flex-col gap-3">
              <h4 className="font-semibold">Navigate</h4>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="font-semibold">Departments</h4>
              <Link href="/studio" className="text-sm text-muted-foreground transition-colors hover:text-primary">XFUSE Studio</Link>
              <Link href="/marketing" className="text-sm text-muted-foreground transition-colors hover:text-primary">XFUSE Marketing</Link>
              <Link href="/cveeez" className="text-sm text-muted-foreground transition-colors hover:text-primary">CVEEEZ</Link>
            </div>
             <div className="flex flex-col gap-3">
              <h4 className="font-semibold">Contact</h4>
              <a href="mailto:hello@xfuse.com" className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
              <a href="#" className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
                 <MessageSquare className="h-4 w-4" />
                 <span>WhatsApp</span>
              </a>
               <a href="#" className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
                 <Bot className="h-4 w-4" />
                 <span>Social</span>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} XFUSE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
