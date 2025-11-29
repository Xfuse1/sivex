"use client";

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import LiquidEther from '@/components/LiquidEther';
import FloatingShape from '@/components/shared/floating-shape';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0 z-0">
        <LiquidEther
          colors={['#0B1E3B', '#2D7FE3', '#FF6B6B', '#00B894']}
          mouseForce={20}
          cursorSize={100}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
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
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="relative z-10 font-headline text-4xl font-bold leading-tight tracking-tighter md:text-6xl lg:text-7xl"
        >
          We Build Digital Experiences
          <br />
          That Grow Your Business.
        </motion.h1>
        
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
