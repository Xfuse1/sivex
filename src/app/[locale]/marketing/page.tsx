"use client";
import Image from 'next/image';
import { BarChart, Bot, Heart, Target } from 'lucide-react';

import { AnimatedSection } from '@/components/shared/animated-section';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { xfuseMarketingServices, marketingTeam, testimonials } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function MarketingPage() {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <AnimatedSection className="pt-24 md:pt-32">
        <div className="container mx-auto max-w-6xl text-center">
          <Badge variant="outline" className="mb-4">Sivex Marketing</Badge>
          <h1 className="font-headline text-4xl font-bold md:text-6xl">Creative Strategies, Measurable Growth</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
            We're not just a marketing agency; we're your growth partner. We combine data-driven insights with creative storytelling to build brands and drive results.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <div className="container mx-auto max-w-6xl">
          <h2 className="mb-12 text-center font-headline text-3xl font-bold">Our Services</h2>
          <div className="mx-auto grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 place-items-center">
            {xfuseMarketingServices.map(service => (
              <Card key={service} className='w-full text-left'>
                <CardHeader>
                  <CardTitle>{service}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-secondary/20">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="mb-12 text-center font-headline text-3xl font-bold">The Customer Journey</h2>
          <div className="mx-auto grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 place-items-center">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary"><Target className="icon-animate" /></div>
              <h3 className="text-xl font-bold">Awareness</h3>
              <p className="mt-2 text-muted-foreground">Capturing attention with compelling content and targeted ads.</p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary"><Bot className="icon-animate" /></div>
              <h3 className="text-xl font-bold">Consideration</h3>
              <p className="mt-2 text-muted-foreground">Nurturing leads with valuable information and building trust.</p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary"><BarChart className="icon-animate" /></div>
              <h3 className="text-xl font-bold">Conversion</h3>
              <p className="mt-2 text-muted-foreground">Driving action with optimized funnels and clear calls-to-action.</p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary"><Heart className="icon-animate" /></div>
              <h3 className="text-xl font-bold">Loyalty</h3>
              <p className="mt-2 text-muted-foreground">Fostering long-term relationships through engagement and community.</p>
            </div>
          </div>
        </div>
      </AnimatedSection>
      
      <AnimatedSection>
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="mb-12 text-center font-headline text-3xl font-bold">Meet the Team</h2>
          <div className="mx-auto grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 place-items-center">
            {marketingTeam.map(member => {
              const image = PlaceHolderImages.find(p => p.id === member.imageId);
              return (
              <Card key={member.name} className="text-center w-full">
                <CardContent className="pt-6">
                  <Avatar className="mx-auto h-24 w-24">
                    {image && <AvatarImage src={image.imageUrl} alt={member.name} data-ai-hint={image.imageHint}/>}
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h3 className="mt-4 text-xl font-bold">{member.name}</h3>
                  <p className="text-primary">{member.role}</p>
                </CardContent>
              </Card>
            )})}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-secondary/20">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="mb-12 text-center font-headline text-3xl font-bold">What Our Clients Say</h2>
          <div className="mx-auto grid grid-cols-1 gap-8 md:grid-cols-2 place-items-center">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className='w-full text-left'>
                <CardHeader>
                  <CardDescription>"{testimonial.quote}"</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold">{testimonial.author}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="font-headline text-3xl font-bold">Ready to amplify your brand?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Let's create a marketing strategy that delivers real results.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/contact">Start a Campaign</Link>
          </Button>
        </div>
      </AnimatedSection>
    </div>
  );
}
