"use client";

import Link from 'next/link';
import { Menu, X, Code } from 'lucide-react';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { navLinks } from '@/lib/data';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '../theme-toggle';
import { LanguageToggle } from '../language-toggle';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations('nav');

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between text-center">
        <Link href="/" className="flex items-center gap-2 font-headline text-lg font-bold">
          <Code className="h-6 w-6 text-primary icon-animate" />
          <span>XFUSE</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/" className={cn('text-sm font-medium transition-colors hover:text-primary', pathname === '/' ? 'text-primary' : 'text-muted-foreground')}>{t('home')}</Link>
          <Link href="/about" className={cn('text-sm font-medium transition-colors hover:text-primary', pathname === '/about' ? 'text-primary' : 'text-muted-foreground')}>{t('about')}</Link>
          <Link href="/services" className={cn('text-sm font-medium transition-colors hover:text-primary', pathname === '/services' ? 'text-primary' : 'text-muted-foreground')}>{t('services')}</Link>
          <Link href="/#why-xfuse" className={cn('text-sm font-medium transition-colors hover:text-primary', pathname.includes('#why-xfuse') ? 'text-primary' : 'text-muted-foreground')}>{t('whyXfuse')}</Link>
          <Link href="/contact" className={cn('text-sm font-medium transition-colors hover:text-primary', pathname === '/contact' ? 'text-primary' : 'text-muted-foreground')}>{t('contact')}</Link>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageToggle />
          <ThemeToggle />
          <Button asChild>
            <Link href="/contact">{t('cta')}</Link>
          </Button>
        </div>

        <div className="md:hidden flex gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {isOpen && (
        <div className="container absolute grid gap-4 bg-background pb-4 md:hidden">
          <nav className="flex flex-col gap-4 p-4">
            <Link href="/" onClick={() => setIsOpen(false)} className={cn('text-lg font-medium transition-colors hover:text-primary', pathname === '/' ? 'text-primary' : 'text-foreground')}>{t('home')}</Link>
            <Link href="/about" onClick={() => setIsOpen(false)} className={cn('text-lg font-medium transition-colors hover:text-primary', pathname === '/about' ? 'text-primary' : 'text-foreground')}>{t('about')}</Link>
            <Link href="/services" onClick={() => setIsOpen(false)} className={cn('text-lg font-medium transition-colors hover:text-primary', pathname === '/services' ? 'text-primary' : 'text-foreground')}>{t('services')}</Link>
             <Link href="/#why-xfuse" onClick={() => setIsOpen(false)} className={cn('text-lg font-medium transition-colors hover:text-primary', pathname.includes('#why-xfuse') ? 'text-primary' : 'text-foreground')}>{t('whyXfuse')}</Link>
            <Link href="/contact" onClick={() => setIsOpen(false)} className={cn('text-lg font-medium transition-colors hover:text-primary', pathname === '/contact' ? 'text-primary' : 'text-foreground')}>{t('contact')}</Link>
          </nav>
          
          <Button asChild>
            <Link href="/contact" onClick={() => setIsOpen(false)}>{t('cta')}</Link>
          </Button>
        </div>
      )}
    </header>
  );
}
