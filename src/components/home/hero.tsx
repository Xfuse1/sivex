"use client";

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import FloatingShape from '@/components/shared/floating-shape';
import Ballpit from '../Ballpit';
import BlurText from '../shared/BlurText';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Ballpit
          // colors={[ '#0B1E3B', '#2D7FE3', '#FF6B6B' ]}
          gravity={0.1}
          friction={0.9}
          wallBounce={0.9}
          followCursor={true}
        />
        <div className="absolute inset-0 bg-background/70" />
      </div>
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20 md:opacity-30"
        >
          <FloatingShape />
        </motion.div>
        
        <div
          className="relative z-10 font-headline text-4xl font-bold leading-tight tracking-tighter md:text-6xl lg:text-7xl"
        >
          <BlurText
            text="We Build Digital Experiences That Grow Your Business."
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
          className="relative z-10 mt-6 max-w-2xl text-lg text-muted-foreground"
        >
          Unifying web development, marketing, and recruitment under one roof to create seamless, high-impact digital solutions.
        </motion.p>
      </div>

       <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="h-8 w-8 animate-bounce text-muted-foreground" />
      </motion.div>
    </section>
  );
}
