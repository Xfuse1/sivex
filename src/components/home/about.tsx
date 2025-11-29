import { AnimatedSection } from '@/components/shared/animated-section';
import SpotlightCard from '../shared/SpotlightCard';
import { Target, Eye, Users } from 'lucide-react';

export default function About() {
  return (
    <AnimatedSection>
      <div className="container mx-auto max-w-5xl text-center">
        <h2 className="mb-8 font-headline text-3xl font-bold md:text-4xl">
          About XFuse Group
        </h2>

        <p className="mb-6 text-lg text-muted-foreground md:text-xl">
          At XFuse Group, we transform ideas into a fully integrated digital
          reality.
        </p>

        <p className="mb-12 text-lg text-muted-foreground">
          We are a specialized group made up of three core divisions that work
          seamlessly together to deliver complete digital solutions: Web
          Development, Digital Marketing, and HR Tech &amp; Recruitment
          Services.
        </p>

        {/* Mission + Vision cards row, perfectly centered */}
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2 md:justify-items-center">
          {/* Mission card */}
          <SpotlightCard spotlightColor="hsla(var(--primary) / 0.15)">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-primary/10 p-3 text-primary">
                <Target className="h-8 w-8" />
              </div>
              <h3 className="mb-4 font-headline text-2xl font-bold">
                Our Mission
              </h3>
              <p className="mb-4 text-muted-foreground">
                To create digital solutions that bring together: Quality, Speed,
                Scalability, and Real Results.
              </p>
              <p className="mt-4 text-muted-foreground">
                We don’t work as a service provider —{' '}
                <strong className="text-foreground">
                  we work as your Success Partner.
                </strong>{' '}
                We listen… analyze… innovate… then build a product designed to
                stand the test of time.
              </p>
            </div>
          </SpotlightCard>

          {/* Vision card */}
          <SpotlightCard spotlightColor="hsla(var(--accent) / 0.1)">
             <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-full bg-accent/10 p-3 text-accent">
                <Eye className="h-8 w-8" />
              </div>
              <h3 className="mb-4 font-headline text-2xl font-bold">
                Our Vision
              </h3>
              <p className="mb-4 text-muted-foreground">
                To become the leading reference in transforming ideas into
                successful digital products through:
              </p>
              <ul className="list-inside list-disc space-y-2 text-left text-muted-foreground">
                <li>Advanced technology</li>
                <li>Modern marketing strategies</li>
                <li>Intelligent recruitment solutions</li>
                <li>A specialized team that works as a partner</li>
              </ul>
            </div>
          </SpotlightCard>
        </div>

        {/* Team card, same centered width */}
        <div className="mx-auto mt-8 max-w-4xl">
          <SpotlightCard>
            <div className="text-center">
              <div className="mx-auto mb-4 flex w-fit rounded-full bg-secondary/50 p-3 text-foreground">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="mb-4 font-headline text-2xl font-bold">
                Our Team
              </h3>
              <p className="mb-6 text-muted-foreground">
                The XFuse team is composed of: Developers, Marketers, Content
                writers, Designers, Researchers, and HR specialists.
              </p>
              <p className="text-lg text-foreground">
                We are united by one passion:{' '}
                <strong className="font-semibold">
                  Building meaningful work that delivers real results and
                  lasting impact.
                </strong>
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </AnimatedSection>
  );
}
