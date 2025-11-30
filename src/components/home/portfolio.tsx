"use client";

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { AnimatedSection } from '@/components/shared/animated-section';
import { portfolioProjects } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const cardVariants = {
  offscreen: {
    opacity: 0,
    y: 50,
  },
  onscreen: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      bounce: 0.3,
      duration: 0.8,
      delay: i * 0.1,
    },
  }),
};

const getDepartmentStyle = (department: string) => {
    switch (department) {
        case 'Studio':
            return 'bg-primary/10 text-primary border-primary/20';
        case 'Marketing':
            return 'bg-accent/10 text-accent border-accent/20';
        case 'CVEEEZ':
            return 'bg-chart-3/10 text-chart-3 border-chart-3/20';
        default:
            return 'bg-secondary text-secondary-foreground';
    }
};


export default function Portfolio() {
  const t = useTranslations('portfolio');
  const tDept = useTranslations('departments');

  return (
    <AnimatedSection id="portfolio">
      <div className="container mx-auto max-w-6xl text-center">
        <div className="mb-12">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            {t('title')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {portfolioProjects.map((project, index) => {
            const image = PlaceHolderImages.find(p => p.id === project.imageId);
            return (
              <motion.div
                key={project.titleKey}
                custom={index}
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true, amount: 0.3 }}
                variants={cardVariants}
              >
                <Card className="group relative h-full transform-gpu overflow-hidden rounded-2xl text-left transition-all duration-300 hover:-translate-y-2">
                  <CardContent className="p-0">
                    <div className="relative aspect-[4/3] w-full">
                       {image && (
                         <Image
                            src={image.imageUrl}
                            alt={t(project.titleKey)}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            data-ai-hint={image.imageHint}
                         />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                    <div className="absolute bottom-0 left-0 p-6">
                       <Badge className={cn("mb-2 border", getDepartmentStyle(project.department))}>
                          {tDept(project.departmentKey)}
                       </Badge>
                       <h3 className="font-headline text-xl font-bold text-white">
                         {t(project.titleKey)}
                       </h3>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
