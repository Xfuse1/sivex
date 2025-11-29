"use client";

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { featuredWork } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AnimatedSection } from '@/components/shared/animated-section';
import { Card, CardContent } from '@/components/ui/card';

const filters = ['All', 'Websites', 'Marketing Work', 'CVEEEZ Projects', 'Automations'];

export default function FeaturedWork() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredWork =
    activeFilter === 'All'
      ? featuredWork
      : featuredWork.filter((item) => item.category === activeFilter);

  return (
    <AnimatedSection>
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">Our Featured Work</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            A glimpse into the innovative solutions and successful projects we've delivered across our departments.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? 'default' : 'outline'}
              onClick={() => setActiveFilter(filter)}
              className="rounded-full"
            >
              {filter}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredWork.map((item, index) => {
            const placeholder = PlaceHolderImages.find(p => p.id === item.imageId);
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card className="group overflow-hidden">
                  <CardContent className="relative aspect-[3/2] p-0">
                    {placeholder && (
                        <Image
                            src={placeholder.imageUrl}
                            alt={item.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            data-ai-hint={placeholder.imageHint}
                        />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-0 p-4">
                      <h3 className="font-semibold text-white">{item.title}</h3>
                      <p className="text-sm text-gray-300">{item.category}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
