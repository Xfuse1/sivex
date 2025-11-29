import { AnimatedSection } from '@/components/shared/animated-section';

export default function About() {
  return (
    <AnimatedSection>
      <div className="container max-w-4xl text-left">
        <h2 className="mb-8 text-center font-headline text-3xl font-bold md:text-4xl">
          About XFuse Group
        </h2>

        <p className="mb-6 text-lg text-muted-foreground">
          At XFuse Group, we transform ideas into a fully integrated digital
          reality. We are a specialized group made up of three core divisions that
          work seamlessly together to deliver complete digital solutions: Web
          Development, Digital Marketing, and HR Tech &amp; Recruitment Services.
        </p>
        <p className="mb-12 text-lg text-muted-foreground">
          We believe that real success starts with a deep understanding of the
          client’s needs. By combining creativity with high-quality engineering,
          we build digital experiences that give your brand the strength it truly
          deserves.
        </p>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div>
            <h3 className="mb-4 font-headline text-2xl font-bold">
              ⭐ Our Mission
            </h3>
            <p className="mb-4 text-muted-foreground">
              To create digital solutions that bring together:
            </p>
            <ul className="list-inside list-disc space-y-2 text-muted-foreground">
              <li>Quality</li>
              <li>Speed</li>
              <li>Scalability</li>
              <li>Real Results</li>
            </ul>
            <p className="mt-4 text-muted-foreground">
              We don’t work as a service provider —{' '}
              <strong className="text-foreground">we work as your Success Partner.</strong> We
              listen… analyze… innovate… then build a product designed to stand
              the test of time.
            </p>
          </div>
          <div>
            <h3 className="mb-4 font-headline text-2xl font-bold">
              ⭐ Our Vision
            </h3>
            <p className="mb-4 text-muted-foreground">
              To become the leading reference in transforming ideas into
              successful digital products through:
            </p>
            <ul className="list-inside list-disc space-y-2 text-muted-foreground">
              <li>Advanced technology</li>
              <li>Modern marketing strategies</li>
              <li>Intelligent recruitment solutions</li>
              <li>
                A specialized team that works as a partner, not just an executor
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-lg bg-secondary/30 p-8 text-center">
          <h3 className="mb-4 font-headline text-2xl font-bold">
            ⭐ Our Team
          </h3>
          <p className="mb-6 text-muted-foreground">
            The XFuse team is composed of: Developers, Marketers, Content
            writers, Designers, Researchers, and HR specialists.
          </p>
          <p className="text-lg text-foreground">
            We are united by one passion:{' '}
            <strong className="font-semibold">
              Building meaningful work that delivers real results and lasting
              impact.
            </strong>
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
