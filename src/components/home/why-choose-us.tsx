"use client";

import { useTranslations } from 'next-intl';
import {
  BarChart,
  Palette,
  Cog,
  Lightbulb,
  Zap,
  Handshake,
  Rocket,
} from 'lucide-react';
import { AnimatedSection } from '@/components/shared/animated-section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const iconMap = {
  '1': BarChart,
  '2': Palette,
  '3': Cog,
  '4': Lightbulb,
  '5': Zap,
  '6': Handshake,
  '7': Rocket,
};

const iconStyles = [
    { class: 'text-primary', shadow: 'shadow-[0_8px_30px_rgb(var(--primary-hsl)/0.2)]' },
    { class: 'text-accent', shadow: 'shadow-[0_8px_30px_rgb(var(--accent-hsl)/0.2)]' },
    { class: 'text-chart-3', shadow: 'shadow-[0_8px_30px_rgb(var(--chart-3-hsl)/0.2)]' },
    { class: 'text-primary', shadow: 'shadow-[0_8px_30px_rgb(var(--primary-hsl)/0.2)]' },
    { class: 'text-accent', shadow: 'shadow-[0_8px_30px_rgb(var(--accent-hsl)/0.2)]' },
    { class: 'text-chart-3', shadow: 'shadow-[0_8px_30px_rgb(var(--chart-3-hsl)/0.2)]' },
    { class: 'text-primary', shadow: 'shadow-[0_8px_30px_rgb(var(--primary-hsl)/0.2)]' },
];

export default function WhyChooseUs() {
  const t = useTranslations('whyChooseUs');
  const features = [
    {
      id: '1',
      title: t('feature1.title'),
      description: t('feature1.description'),
    },
    {
      id: '2',
      title: t('feature2.title'),
      description: t('feature2.description'),
    },
    {
      id: '3',
      title: t('feature3.title'),
      description: t('feature3.description'),
    },
    {
      id: '4',
      title: t('feature4.title'),
      description: t('feature4.description'),
    },
    {
      id: '5',
      title: t('feature5.title'),
      description: t('feature5.description'),
    },
    {
      id: '6',
      title: t('feature6.title'),
      description: t('feature6.description'),
    },
    {
      id: '7',
      title: t('feature7.title'),
      description: t('feature7.description'),
    },
  ];

  return (
    <AnimatedSection className="bg-secondary/20">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            {t('title')}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.id as keyof typeof iconMap] || BarChart;
            const style = iconStyles[index % iconStyles.length];
            return (
              <Card key={feature.title} className={cn('transition-transform duration-300 hover:-translate-y-2', style.shadow)}>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className={cn('flex h-12 w-12 items-center justify-center rounded-full bg-background/50', style.class)}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="font-headline text-xl">
                      {feature.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
