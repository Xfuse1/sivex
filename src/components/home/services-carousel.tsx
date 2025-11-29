"use client";

import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

import { services as serviceData } from '@/lib/data';
import { AnimatedSection } from '../shared/animated-section';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';

const ServicesCarousel = () => {
  const t = useTranslations('services');
  const [emblaRef] = useEmblaCarousel({ loop: true, align: 'start' }, [Autoplay({ delay: 5000 })]);

  const services = [
    { icon: serviceData[0].icon, title: t('social'), description: t('socialDesc'), color: 'hsl(var(--primary-hsl))' },
    { icon: serviceData[1].icon, title: t('ads'), description: t('adsDesc'), color: 'hsl(var(--accent-hsl))' },
    { icon: serviceData[2].icon, title: t('content'), description: t('contentDesc'), color: 'hsl(var(--chart-3-hsl))' },
    { icon: serviceData[3].icon, title: t('webDev'), description: t('webDevDesc'), color: 'hsl(var(--primary-hsl))' },
    { icon: serviceData[4].icon, title: t('webApps'), description: t('webAppsDesc'), color: 'hsl(var(--accent-hsl))' },
    { icon: serviceData[5].icon, title: t('automation'), description: t('automationDesc'), color: 'hsl(var(--chart-3-hsl))' },
    { icon: serviceData[6].icon, title: t('cv'), description: t('cvDesc'), color: 'hsl(var(--primary-hsl))' },
    { icon: serviceData[7].icon, title: t('linkedin'), description: t('linkedinDesc'), color: 'hsl(var(--accent-hsl))' },
    { icon: serviceData[8].icon, title: t('aiBuilder'), description: t('aiBuilderDesc'), color: 'hsl(var(--chart-3-hsl))' },
  ];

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

  return (
    <AnimatedSection>
      <div className="container max-w-6xl text-center">
        <div className="mb-12">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            {t('title')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {t('subtitle')}
          </p>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="min-w-0 flex-shrink-0 flex-grow-0 basis-full px-2 md:basis-1/2 lg:basis-1/3"
                custom={index}
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true, amount: 0.3 }}
                variants={cardVariants}
              >
                <Card 
                  className="group h-full transform-gpu p-8 text-left transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02]"
                  style={{ 
                    // @ts-ignore
                    '--glow-color': service.color.replace('hsl(','hsla(').replace(')',' / 0.4)')
                  }}
                  onMouseMove={(e) => {
                    const card = e.currentTarget;
                    const rect = card.getBoundingClientRect();
                    card.style.setProperty('--glow-color', service.color.replace('hsl(','hsla(').replace(')',' / 0.4)'));
                  }}
                >
                  <div 
                    className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg"
                    style={{ backgroundColor: service.color.replace('hsl(','hsla(').replace(')',' / 0.1)') }}
                  >
                    <service.icon className="h-8 w-8" style={{ color: service.color }}/>
                  </div>
                  <h3 className="mb-3 font-headline text-xl font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {service.description}
                  </p>
                  <style jsx>{`
                    .group:hover {
                      box-shadow: 0 0 30px var(--glow-color);
                    }
                  `}</style>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default ServicesCarousel;
