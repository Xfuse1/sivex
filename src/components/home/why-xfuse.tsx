"use client";

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Database, Palette, Server, BarChart, Zap, Handshake } from 'lucide-react';
import { AnimatedSection } from '../shared/animated-section';

const features = [
  {
    icon: Database,
    titleKey: "feature1.title",
    descriptionKey: "feature1.description",
    color: "hsl(var(--primary-hsl))",
  },
  {
    icon: Palette,
    titleKey: "feature2.title",
    descriptionKey: "feature2.description",
    color: "hsl(var(--accent-hsl))",
  },
  {
    icon: Server,
    titleKey: "feature3.title",
    descriptionKey: "feature3.description",
    color: "hsl(var(--chart-3-hsl))",
  },
  {
    icon: BarChart,
    titleKey: "feature4.title",
    descriptionKey: "feature4.description",
    color: "hsl(var(--primary-hsl))",
  },
  {
    icon: Zap,
    titleKey: "feature5.title",
    descriptionKey: "feature5.description",
    color: "hsl(var(--accent-hsl))",
  },
  {
    icon: Handshake,
    titleKey: "feature6.title",
    descriptionKey: "feature6.description",
    color: "hsl(var(--chart-3-hsl))",
  },
];

const cardVariants = {
  offscreen: {
    y: 50,
    opacity: 0,
  },
  onscreen: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      bounce: 0.4,
      duration: 0.8,
      delay: i * 0.1,
    },
  }),
};

export default function WhyXfuse() {
  const t = useTranslations('whyChooseUs');

  return (
    <AnimatedSection id="why-sivex">
      <div className="container mx-auto max-w-6xl text-center">
        <h2 className="mb-4 font-headline text-3xl font-bold md:text-4xl">
          {t('title')}
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-lg text-muted-foreground">
          {t('subtitle')}
        </p>

        <div className="mx-auto grid grid-cols-1 justify-items-center gap-8 md:grid-cols-2 lg:grid-cols-3 place-items-center">
          {features.map((feature, i) => (
            <motion.div
              key={feature.titleKey}
              className="w-full max-w-sm"
              custom={i}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.4 }}
              variants={cardVariants}
            >
              <motion.div
                className={`group relative flex h-full w-full transform-gpu flex-col items-center rounded-2xl bg-card p-8 text-center transition-shadow duration-300 ease-out border-2 border-transparent`}
                whileHover={{ 
                  scale: 1.03, 
                  translateY: -8, 
                  boxShadow: `0 0 30px ${feature.color.replace('hsl','hsla').replace(')',' / 0.5)')}`,
                  borderColor: feature.color,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div 
                  className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-opacity-10"
                  style={{ backgroundColor: feature.color.replace('hsl','hsla').replace(')',' / 0.1)') }}
                >
                  <feature.icon className="h-8 w-8 icon-animate" style={{ color: feature.color }}/>
                </div>
                <h3 className="mb-3 font-headline text-xl font-bold text-foreground">
                  {t(feature.titleKey)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(feature.descriptionKey)}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
