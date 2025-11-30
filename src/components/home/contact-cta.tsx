"use client";

import { Mail, MessageSquare } from 'lucide-react';
import { AnimatedSection } from '@/components/shared/animated-section';
import { ContactForm } from '@/components/contact/contact-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';

export default function ContactCta() {
  const t = useTranslations('contact');
  const whatsappUrl = "https://wa.me/201508557715?text=Hello%2C%20I'd%20like%20to%20chat%20about%20your%20services.";
  return (
    <section id="contact">
      <AnimatedSection>
        <div className="container mx-auto max-w-6xl text-center">
          <div className="">
            <h1 className="font-headline text-4xl font-bold md:text-6xl">{t('title')}</h1>
            <p className="mt-6 text-lg text-muted-foreground">
              {t('subtitle')}
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-12 md:grid-cols-2">
            <Card>
              <CardHeader className="text-left">
                <CardTitle>{t('formTitle')}</CardTitle>
                <CardDescription>{t('formDescription')}</CardDescription>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>

            <div className="flex flex-col gap-8">
              <Card>
                <CardHeader className="text-left">
                  <CardTitle>{t('directTitle')}</CardTitle>
                  <CardDescription>{t('directDescription')}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button asChild variant="outline" className="w-full justify-start text-left h-auto p-4">
                    <a href="mailto:Info@xfuse.online">
                      <Mail className="mr-4 h-5 w-5 text-primary" />
                      <div className="space-y-1">
                          <p className="font-semibold">{t('email')}</p>
                          <p className="text-sm text-muted-foreground">Info@xfuse.online</p>
                      </div>
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="w-full justify-start text-left h-auto p-4">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <MessageSquare className="mr-4 h-5 w-5 text-primary" />
                      <div className="space-y-1">
                          <p className="font-semibold">{t('whatsapp')}</p>
                          <p className="text-sm text-muted-foreground">{t('whatsappDesc')}</p>
                      </div>
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
