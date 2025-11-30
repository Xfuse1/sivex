"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Target, Eye, Users, Award } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { AnimatedSection } from '@/components/shared/animated-section';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const cardVariants = {
  offscreen: {
    opacity: 0,
    y: 30,
  },
  onscreen: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      bounce: 0.3,
      duration: 0.8,
      delay: i * 0.15,
    },
  }),
};

export default function About() {
  const t = useTranslations('about');
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-main');

  const infoCards = [
    {
      icon: Target,
      title: t('missionTitle'),
      description: t('missionText1'),
      color: "hsl(var(--primary-hsl))",
    },
    {
      icon: Eye,
      title: t('visionTitle'),
      description: t('visionText1'),
      color: "hsl(var(--accent-hsl))",
    },
    {
      icon: Users,
      title: t('teamTitle'),
      description: t('teamText1'),
      color: "hsl(var(--chart-3-hsl))",
    }
  ];

  return (
    <AnimatedSection id="about">
      <div className="container mx-auto max-w-6xl text-center">
        <div className="mb-12">
          <Badge variant="outline" className="px-4 py-2 text-base">{t('badge')}</Badge>
          <h2 className="mt-4 font-headline text-3xl font-bold md:text-4xl">
            {t('title')}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
            {t('subtitle1')}
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left Column - Image */}
          <motion.div 
            className="relative mx-auto max-w-md"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-card shadow-lg">
              {aboutImage && (
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  data-ai-hint={aboutImage.imageHint}
                />
              )}
            </div>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1]}}
              className="absolute -bottom-6 -right-6"
            >
              <div
                className="flex items-center gap-2 rounded-full border border-primary/20 bg-background/80 px-4 py-2 text-sm font-semibold text-foreground shadow-xl backdrop-blur-sm"
                style={{
                  boxShadow: '0 0 20px hsla(var(--primary-hsl), 0.3)',
                }}
              >
                <Award className="h-5 w-5 text-primary icon-animate" />
                <span>+5 Years Experience</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Info Cards */}
          <div className="flex flex-col gap-6">
            {infoCards.map((card, i) => (
              <motion.div
                key={card.title}
                custom={i}
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true, amount: 0.5 }}
                variants={cardVariants}
              >
                <motion.div
                  className="group relative h-full rounded-2xl bg-card p-6 text-left shadow-md transition-all duration-300"
                   whileHover={{ 
                    translateY: -4,
                    boxShadow: `0 10px 20px -5px ${card.color.replace('hsl','hsla').replace(')',' / 0.2)')}`
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div 
                      className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg"
                      style={{ backgroundColor: card.color.replace('hsl','hsla').replace(')',' / 0.1)') }}
                    >
                      <card.icon className="h-6 w-6 icon-animate" style={{ color: card.color }} />
                    </div>
                    <div>
                      <h3 className="mb-2 font-headline text-xl font-bold">{card.title}</h3>
                      <p className="text-muted-foreground">{card.description}</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
