"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AnimatedSection } from '@/components/shared/animated-section';
import { Button } from '@/components/ui/button';
import ElectricBorder from '../shared/ElectricBorder';

const borderColors = [
  'hsl(var(--primary))',
  'hsl(var(--accent))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
];

export default function DepartmentCards() {
  const t = useTranslations('departments');
  const depts = [
    { name: t('studioTitle'), description: t('studioDescription'), link: 'https://studio--studio-6644269024-634e3.us-central1.hosted.app/', external: true },
    { name: t('marketingTitle'), description: t('marketingDescription'), link: 'https://studio--studio-6894814091-643ca.us-central1.hosted.app/', external: true },
    { name: t('cveeezTitle'), description: t('cveeezDescription'), link: 'https://cveeez01.vercel.app/', external: true },
    { name: t('homeStylistTitle'), description: t('homeStylistDescription'), link: 'https://homestylist-d3c69.web.app/', external: true, image: 'https://i.postimg.cc/KzxGHdhM/مكه.jpg' },
  ];

  return (
    <AnimatedSection className="bg-secondary/20">
      <div className="container mx-auto max-w-7xl text-center">
        <div className="mx-auto grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 place-items-center">
          {depts.map((dept, index) => {
            const color = borderColors[index % borderColors.length];
            const isAccent = color.includes('accent');
            
            return (
              <motion.div
                key={dept.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-full w-full max-w-sm"
              >
                <ElectricBorder
                  className="h-full"
                  color={color}
                  speed={1}
                  chaos={0.3}
                  thickness={1.5}
                  style={{ borderRadius: 'var(--radius)' }}
                >
                  <Card className="flex h-full transform-gpu flex-col transition-all duration-300 text-left overflow-hidden">
                    {dept.image && (
                      <div className="relative aspect-video w-full">
                        <Image
                          src={dept.image}
                          alt={dept.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="font-headline text-xl">{dept.name}</CardTitle>
                      <CardDescription>{dept.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow" />
                    <div className="p-6 pt-0">
                      <Button asChild style={{
                        // @ts-ignore
                        '--custom-color': color,
                        backgroundColor: color,
                        borderColor: color,
                        color: isAccent ? 'hsl(var(--accent-foreground))' : 'hsl(var(--primary-foreground))'
                      }}
                      className="hover:opacity-80 border"
                      >
                        <Link href={dept.link} target={dept.external ? '_blank' : '_self'} rel={dept.external ? 'noopener noreferrer' : ''}>
                          {t('learnMore')} <ArrowRight className="ms-2 h-4 w-4 icon-animate" />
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
