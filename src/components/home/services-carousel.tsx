"use client";

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import { allServices } from '@/lib/data';
import { AnimatedSection } from '../shared/animated-section';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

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

const ServiceCarousel = ({ services, color, id }: { services: any[], color: string, id: string }) => {
  const t = useTranslations('services');
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex -ml-4">
          {services.map((service, index) => (
            <motion.div
              key={`${id}-${index}`}
              className="min-w-0 flex-shrink-0 flex-grow-0 basis-[90%] pl-4 md:basis-1/2 lg:basis-1/3"
              custom={index}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariants}
            >
              <Card 
                className="group h-full transform-gpu p-8 text-left transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02]"
                style={{ 
                  // @ts-ignore
                  '--glow-color': color.replace('hsl(','hsla(').replace(')',' / 0.4)'),
                }}
              >
                <div 
                  className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg"
                  style={{ backgroundColor: color.replace('hsl(','hsla(').replace(')',' / 0.1)') }}
                >
                  <service.icon className="h-8 w-8 icon-animate" style={{ color }}/>
                </div>
                <h3 className="mb-3 font-headline text-xl font-bold text-foreground">
                  {t(service.titleKey)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(service.descriptionKey)}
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
       <Button
          variant="outline"
          size="icon"
          className="absolute left-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full md:left-4 z-10 flex"
          onClick={scrollPrev}
          disabled={!canScrollPrev}
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="sr-only">Previous</span>
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full md:right-4 z-10 flex"
          onClick={scrollNext}
          disabled={!canScrollNext}
        >
          <ArrowRight className="h-5 w-5" />
          <span className="sr-only">Next</span>
        </Button>
    </div>
  );
};


export default function ServicesTabs() {
    const t = useTranslations('services');

    const serviceCategories = [
        {
            id: 'studio',
            titleKey: 'studioTitle',
            color: 'hsl(var(--primary-hsl))',
            services: allServices.studio,
        },
        {
            id: 'marketing',
            titleKey: 'marketingTitle',
            color: 'hsl(var(--accent-hsl))',
            services: allServices.marketing,
        },
        {
            id: 'cveeez',
            titleKey: 'cveeezTitle',
            color: 'hsl(var(--chart-3-hsl))',
            services: allServices.cveeez,
        }
    ];

    return (
        <AnimatedSection id="services">
            <div className="container mx-auto max-w-6xl text-center">
                <div className="mb-12">
                    <h2 className="font-headline text-3xl font-bold md:text-4xl">
                        {t('title')}
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                        {t('subtitle')}
                    </p>
                </div>

                <Tabs defaultValue="studio" className="w-full">
                    <TabsList className="mb-12 flex h-auto flex-col text-foreground/80 md:flex-row">
                        {serviceCategories.map(cat => (
                           <TabsTrigger key={cat.id} value={cat.id} className="w-full md:w-auto">{t(cat.titleKey)}</TabsTrigger>
                        ))}
                    </TabsList>

                    {serviceCategories.map(cat => (
                        <TabsContent key={cat.id} value={cat.id}>
                            <ServiceCarousel services={cat.services} color={cat.color} id={cat.id} />
                        </TabsContent>
                    ))}
                </Tabs>

            </div>
        </AnimatedSection>
    );
}
