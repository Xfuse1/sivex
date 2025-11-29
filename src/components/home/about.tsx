import { AnimatedSection } from '@/components/shared/animated-section';
import SpotlightCard from '../shared/SpotlightCard';
import { Target, Eye, Users } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function About() {
  const t = useTranslations('about');
  return (
    <AnimatedSection>
      <div className="container mx-auto max-w-5xl text-center">
        <h2 className="mb-8 font-headline text-3xl font-bold md:text-4xl">
          {t('title')}
        </h2>

        <p className="mb-6 text-lg text-muted-foreground md:text-xl">
          {t('subtitle1')}
        </p>

        <p className="mb-12 text-lg text-muted-foreground">
          {t('subtitle2')}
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
                {t('missionTitle')}
              </h3>
              <p className="mb-4 text-muted-foreground">
                {t('missionText1')}
              </p>
              <p className="mt-4 text-muted-foreground">
                {t('missionText2')}{' '}
                <strong className="text-foreground">
                  {t('missionText3')}
                </strong>{' '}
                {t('missionText4')}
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
                {t('visionTitle')}
              </h3>
              <p className="mb-4 text-muted-foreground">
                {t('visionText1')}
              </p>
              <ul className="list-inside list-disc space-y-2 text-left text-muted-foreground">
                <li>{t('visionListItem1')}</li>
                <li>{t('visionListItem2')}</li>
                <li>{t('visionListItem3')}</li>
                <li>{t('visionListItem4')}</li>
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
                {t('teamTitle')}
              </h3>
              <p className="mb-6 text-muted-foreground">
                {t('teamText1')}
              </p>
              <p className="text-lg text-foreground">
                {t('teamText2')}{' '}
                <strong className="font-semibold">
                  {t('teamText3')}
                </strong>
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </AnimatedSection>
  );
}
