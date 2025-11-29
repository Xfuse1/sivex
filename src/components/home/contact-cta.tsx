import Link from 'next/link';
import { MessageSquare } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { AnimatedSection } from '@/components/shared/animated-section';

export default function ContactCta() {
  const whatsappUrl = "https://wa.me/201508557715?text=Hello%2C%20I'd%20like%20to%20chat%20about%20your%20services.";
  return (
    <AnimatedSection>
      <div className="container text-center">
        <h2 className="font-headline text-3xl font-bold md:text-4xl">
          Ready to Elevate Your Digital Presence?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Let's collaborate to build something extraordinary. Whether it's a new website, a marketing campaign, or a recruitment solution, we're here to help.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/contact">Start a Project</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-accent text-accent-foreground hover:bg-accent/90 hover:text-accent-foreground">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageSquare className="mr-2 h-5 w-5" />
              Chat on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </AnimatedSection>
  );
}
