"use client";

import { motion, type MotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedSectionProps extends MotionProps {
  children: React.ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

export function AnimatedSection({
  children,
  className,
  as = 'section',
  ...props
}: AnimatedSectionProps) {
  const MotionComponent = motion[as];

  return (
    <MotionComponent
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn('py-16 md:py-24', className)}
      {...props}
    >
      {children}
    </MotionComponent>
  );
}
