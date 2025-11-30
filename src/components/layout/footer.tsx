"use client";

import Link from 'next/link';
import { Mail, MessageSquare, Facebook, Twitter, Linkedin } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');
  const whatsappUrl = "https://wa.me/201508557715?text=Hello%2C%20I'd%20like%20to%20chat%20about%20your%20services.";
  
  const navLinks = [
    { href: '/', name: t('homeLink') },
    { href: '/#about', name: t('aboutLink') },
    { href: '/#services', name: t('servicesLink') },
    { href: '/#contact', name: t('contactLink') },
  ];

  return (
    <footer className="border-t border-border/40 bg-background/95">
      <div className="container mx-auto max-w-6xl py-12">
        <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3 md:text-left">
          <div className="flex flex-col items-center gap-4 md:items-start">
            <Link href="/" className="flex items-center gap-2 font-headline text-lg font-bold">
              <Image src="https://i.postimg.cc/QxL8zd7D/sivix.png" alt="Sivex Logo" width={64} height={64} className="rounded-md" />
              <span>Sivex</span>
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              {t('tagline')}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:col-span-2">
            <div className="flex flex-col items-center gap-3 md:items-start">
              <h4 className="font-semibold">{t('navigateTitle')}</h4>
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
             <div className="flex flex-col items-center gap-3 md:items-start">
              <h4 className="font-semibold">{t('contactTitle')}</h4>
              <a href="mailto:Info@xfuse.online" className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
                <Mail className="h-4 w-4 icon-animate" />
                <span>{t('emailLink')}</span>
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
                 <MessageSquare className="h-4 w-4 icon-animate" />
                 <span>{t('whatsappLink')}</span>
              </a>
               <div className="flex items-center gap-4">
                 <a href="https://www.facebook.com/XFuse1" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
                   <Facebook className="h-5 w-5 icon-animate" />
                 </a>
                 <a href="https://x.com/_Xfuse" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
                   <Twitter className="h-5 w-5 icon-animate" />
                 </a>
                 <a href="https://www.linkedin.com/in/xfuse-agency" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
                   <Linkedin className="h-5 w-5 icon-animate" />
                 </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          <p>{t('copyright', { year: new Date().getFullYear() })}</p>
        </div>
      </div>
    </footer>
  );
}
