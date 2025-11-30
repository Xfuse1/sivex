"use client";

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { LanguageToggle } from '../language-toggle';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations('nav');

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/#about', label: t('about') },
    { href: '/#services', label: t('services') },
    { href: '/#portfolio', label: t('portfolio') },
    { href: '/#why-sivex', label: t('whyXfuse') },
    { href: '/#contact', label: t('contact') },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between text-center">
        <Link href="/" className="flex items-center gap-2 font-headline text-lg font-bold">
          <Image src="https://i.postimg.cc/QxL8zd7D/sivix.png" alt="Sivex Logo" width={56} height={56} className="rounded-md" />
          <span>Sivex</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={cn('text-sm font-medium transition-colors hover:text-primary', pathname === link.href ? 'text-primary' : 'text-muted-foreground')}>{link.label}</Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageToggle />
          <Button asChild>
            <Link href="/#contact">{t('cta')}</Link>
          </Button>
        </div>

        <div className="md:hidden flex gap-2">
          <LanguageToggle />
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {isOpen && (
        <div className="container absolute grid gap-4 bg-background pb-4 md:hidden">
          <nav className="flex flex-col gap-4 p-4">
             {navLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className={cn('text-lg font-medium transition-colors hover:text-primary', pathname === link.href ? 'text-primary' : 'text-foreground')}>{link.label}</Link>
            ))}
          </nav>
          
          <Button asChild>
            <Link href="/#contact" onClick={() => setIsOpen(false)}>{t('cta')}</Link>
          </Button>
        </div>
      )}
    </header>
  );
}
