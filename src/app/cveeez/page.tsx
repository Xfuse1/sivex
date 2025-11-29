import Image from 'next/image';
import { Cpu, Briefcase, Users, ShoppingCart, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { AnimatedSection } from '@/components/shared/animated-section';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AICVBuilder from '@/components/cveeez/ai-cv-builder';
import { cveeezFeatures } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function CveeezPage() {
  const ss1 = PlaceHolderImages.find(p => p.id === 'cveeez-ss1');
  const ss2 = PlaceHolderImages.find(p => p.id === 'cveeez-ss2');

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <AnimatedSection className="pt-24 md:pt-32">
        <div className="container mx-auto max-w-6xl text-center">
          <Badge variant="outline" className="mb-4">CVEEEZ</Badge>
          <h1 className="font-headline text-4xl font-bold md:text-6xl">The Future of Recruitment is Here</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
            CVEEEZ is an all-in-one platform that leverages AI to connect talent with opportunity. Build your CV, find your dream job, and access powerful HR tools.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className='text-left'>
              <h2 className="font-headline text-3xl font-bold">Recruitment, Reimagined</h2>
              <p className="mt-4 text-muted-foreground">
                We're revolutionizing the hiring process for both candidates and employers. Our intelligent platform streamlines everything from CV creation to job application and candidate management, making recruitment faster, smarter, and more effective.
              </p>
              <ul className="mt-6 space-y-4">
                <li className="flex items-start gap-3">
                  <Cpu className="mt-1 h-5 w-5 flex-shrink-0 text-primary icon-animate" />
                  <span><strong className="text-foreground">For Candidates:</strong> Build a standout CV with our AI assistant and get matched with jobs that fit your profile.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Users className="mt-1 h-5 w-5 flex-shrink-0 text-primary icon-animate" />
                  <span><strong className="text-foreground">For Employers:</strong> Access a pool of qualified candidates and use our HR tools to manage your hiring pipeline efficiently.</span>
                </li>
              </ul>
            </div>
            <div className="relative h-80">
              {ss1 && <Image src={ss1.imageUrl} alt="AI CV Builder Screenshot" fill className="rounded-lg object-cover" data-ai-hint={ss1.imageHint}/>}
            </div>
          </div>
        </div>
      </AnimatedSection>
      
      <AnimatedSection className="bg-secondary/20">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="mb-12 text-center font-headline text-3xl font-bold">Platform Features</h2>
          <div className="mx-auto grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 place-items-center">
            {cveeezFeatures.map(feature => (
              <Card key={feature.title} className="text-left w-full">
                <CardHeader>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection>
          <AICVBuilder />
      </AnimatedSection>
      
      <AnimatedSection className="bg-secondary/20">
        <div className="container mx-auto max-w-6xl">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="relative h-80">
                {ss2 && <Image src={ss2.imageUrl} alt="Marketplace Screenshot" fill className="rounded-lg object-cover" data-ai-hint={ss2.imageHint}/>}
            </div>
            <div className="md:order-first text-left">
              <h2 className="font-headline text-3xl font-bold">Marketplace &amp; E-commerce</h2>
              <p className="mt-4 text-muted-foreground">
                Beyond recruitment, CVEEEZ offers a marketplace for professional services and digital products, creating a vibrant ecosystem for career growth and business development.
              </p>
              <Button asChild variant="link" className="mt-4 p-0">
                <Link href="#">
                  Explore the Marketplace <ArrowRight className="ml-2 h-4 w-4 icon-animate" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="font-headline text-3xl font-bold">Ready to find your next opportunity?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Join CVEEEZ today and take the next step in your career or find the perfect talent for your team.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="#">Request Service</Link>
          </Button>
        </div>
      </AnimatedSection>
    </div>
  );
}
