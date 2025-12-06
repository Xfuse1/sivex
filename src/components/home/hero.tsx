"use client";

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import BlurText from '../shared/BlurText';
import { useTranslations } from 'next-intl';
import { Button } from '../ui/button';
import Link from 'next/link';

export default function Hero() {
  const t = useTranslations('hero');
  const tNav = useTranslations('nav');
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="container relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-4 text-center">
        
        <div
          className="relative z-10 font-headline text-4xl font-bold leading-tight tracking-tighter md:text-6xl lg:text-7xl"
        >
          <BlurText
            text={t('title')}
            delay={100}
            animateBy="words"
            direction="top"
            className="text-inherit"
          />
        </div>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="relative z-10 mt-6 max-w-2xl text-lg text-foreground"
        >
          {t('subtitle')}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="mt-8"
        >
          <Button asChild size="lg">
            <Link href="/#contact">{tNav('cta')}</Link>
          </Button>
        </motion.div>
      </div>

       <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="h-8 w-8 animate-bounce text-muted-foreground icon-animate" />
      </motion.div>
    </section>
  );
}
