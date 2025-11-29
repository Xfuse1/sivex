"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { departments } from '@/lib/data';
import { AnimatedSection } from '@/components/shared/animated-section';
import { Button } from '@/components/ui/button';
import ElectricBorder from '../shared/ElectricBorder';

const borderColors = [
  'hsl(var(--primary))',
  'hsl(var(--accent))',
  'hsl(var(--chart-3))',
];

export default function DepartmentCards() {
  return (
    <AnimatedSection className="bg-secondary/20">
      <div className="container">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {departments.map((dept, index) => {
            const color = borderColors[index % borderColors.length];
            const isAccent = color.includes('accent');
            
            return (
              <motion.div
                key={dept.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-full"
              >
                <ElectricBorder
                  className="h-full"
                  color={color}
                  speed={1}
                  chaos={0.3}
                  thickness={1.5}
                  style={{ borderRadius: 'var(--radius)' }}
                >
                  <Card className="flex h-full transform-gpu flex-col transition-all duration-300">
                    <CardHeader>
                      <CardTitle className="font-headline text-2xl">{dept.name}</CardTitle>
                      <CardDescription>{dept.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow" />
                    <div className="p-6 pt-0">
                      <Button asChild variant={isAccent ? "default" : "outline"} style={{
                        // @ts-ignore
                        '--custom-color': color,
                        backgroundColor: isAccent ? color : 'transparent',
                        borderColor: color,
                        color: isAccent ? 'hsl(var(--accent-foreground))' : color
                      }}
                      className="hover:opacity-80"
                      >
                        <Link href={dept.link}>
                          Learn More <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </Card>
                </ElectricBorder>
              </motion.div>
            )
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
