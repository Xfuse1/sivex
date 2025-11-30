"use client";
import Image from 'next/image';
import { Check, Code, GitBranch, Zap } from 'lucide-react';

import { AnimatedSection } from '@/components/shared/animated-section';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { xfuseStudioServices, technologies } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

export default function StudioPage() {
  const project1 = PlaceHolderImages.find(p => p.id === 'studio-project1');
  const project2 = PlaceHolderImages.find(p => p.id === 'studio-project2');

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <AnimatedSection className="pt-24 md:pt-32">
        <div className="container mx-auto max-w-6xl text-center">
          <Badge variant="outline" className="mb-4">Sivex Studio</Badge>
          <h1 className="font-headline text-4xl font-bold md:text-6xl">Engineering Digital Excellence</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
            We build robust, scalable, and beautiful web experiences. From complex web applications to high-performance e-commerce stores, our engineering is built to last and designed to perform.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <div className="container mx-auto max-w-6xl">
          <h2 className="mb-12 text-center font-headline text-3xl font-bold">Our Services</h2>
          <div className="mx-auto grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-4 place-items-start md:place-items-center">
            {xfuseStudioServices.map((service) => (
              <div key={service} className="flex items-center gap-3">
                <Check className="h-5 w-5 text-primary icon-animate" />
                <span className="font-medium">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
      
      <AnimatedSection className="bg-secondary/20">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="mb-12 text-center font-headline text-3xl font-bold">How We Work</h2>
          <div className="mx-auto grid grid-cols-1 gap-8 md:grid-cols-3 place-items-center">
            <Card>
              <CardHeader className="items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-3 text-primary"><GitBranch className="icon-animate" /></div>
                <CardTitle>1. Discovery &amp; Strategy</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">We dive deep into your goals to architect a solution that aligns with your vision and sets the foundation for success.</CardContent>
            </Card>
            <Card>
              <CardHeader className="items-center text-center">
                 <div className="mb-4 rounded-full bg-primary/10 p-3 text-primary"><Code className="icon-animate" /></div>
                <CardTitle>2. Design &amp; Development</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">Our team brings the vision to life with pixel-perfect design and clean, efficient code, ensuring a seamless user experience.</CardContent>
            </Card>
            <Card>
              <CardHeader className="items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-3 text-primary"><Zap className="icon-animate" /></div>
                <CardTitle>3. Launch &amp; Iterate</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">We deploy your project and monitor its performance, providing ongoing support and iteration to drive continuous improvement.</CardContent>
            </Card>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="mb-12 text-center font-headline text-3xl font-bold">Featured Projects</h2>
          <div className="mx-auto grid grid-cols-1 gap-8 md:grid-cols-2 place-items-center">
            <Card className="overflow-hidden w-full">
              <CardContent className="relative aspect-video p-0">
                {project1 && <Image src={project1.imageUrl} alt="Project 1" fill className="object-cover" data-ai-hint={project1.imageHint}/>}
              </CardContent>
              <div className="p-6 text-left">
                <h3 className="text-xl font-bold">Complex Web Application</h3>
                <p className="mt-2 text-muted-foreground">A multi-tenant SaaS platform with advanced analytics and reporting.</p>
              </div>
            </Card>
            <Card className="overflow-hidden w-full">
              <CardContent className="relative aspect-video p-0">
                {project2 && <Image src={project2.imageUrl} alt="Project 2" fill className="object-cover" data-ai-hint={project2.imageHint}/>}
              </CardContent>
              <div className="p-6 text-left">
                <h3 className="text-xl font-bold">Sleek E-commerce Storefront</h3>
                <p className="mt-2 text-muted-foreground">A headless e-commerce solution with a focus on performance and user experience.</p>
              </div>
            </Card>
          </div>
        </div>
      </AnimatedSection>
      
      <AnimatedSection className="bg-secondary/20">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="mb-8 font-headline text-3xl font-bold">Technologies We Use</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {technologies.map(tech => <Badge key={tech} variant="secondary" className="px-4 py-2 text-lg">{tech}</Badge>)}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="font-headline text-3xl font-bold">Have a project in mind?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Let's discuss how Sivex Studio can bring your vision to life.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </AnimatedSection>
    </div>
  );
}
