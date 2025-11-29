import { whyChooseUsReasons } from '@/lib/data';
import { AnimatedSection } from '@/components/shared/animated-section';
import { CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function WhyChooseUs() {
  return (
    <AnimatedSection className="bg-secondary/20">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">Why Choose XFUSE?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            We combine expertise with a passion for innovation to deliver exceptional results that drive your business forward.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUsReasons.map((reason) => (
            <Card key={reason.title} className="text-center">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <reason.icon className="h-6 w-6" />
                </div>
                <CardTitle className="font-headline text-xl">{reason.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{reason.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
