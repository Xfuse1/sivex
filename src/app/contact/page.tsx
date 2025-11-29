import { Mail, MessageSquare } from 'lucide-react';
import { AnimatedSection } from '@/components/shared/animated-section';
import { ContactForm } from '@/components/contact/contact-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ContactPage() {
  const whatsappUrl = "https://wa.me/201508557715?text=Hello%2C%20I'd%20like%20to%20chat%20about%20your%20services.";
  return (
    <AnimatedSection className="flex flex-col items-center justify-center pt-24 text-center md:pt-32">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold md:text-6xl">Let's Build Together</h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Have a project in mind or just want to say hello? We'd love to hear from you. Fill out the form below or reach out to us directly.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-12 md:grid-cols-2">
          <Card>
            <CardHeader className='text-left'>
              <CardTitle>Send us a Message</CardTitle>
              <CardDescription>We'll get back to you as soon as possible.</CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>

          <div className="flex flex-col gap-8">
            <Card>
              <CardHeader className='text-left'>
                <CardTitle>Direct Contact</CardTitle>
                <CardDescription>For immediate inquiries.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <Button asChild variant="outline" className="w-full justify-start text-left">
                  <a href="mailto:hello@xfuse.com">
                    <Mail className="mr-3 h-5 w-5 text-primary icon-animate" />
                    <div>
                        <p className="font-semibold">Email</p>
                        <p className="text-sm text-muted-foreground">hello@xfuse.com</p>
                    </div>
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start text-left">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageSquare className="mr-3 h-5 w-5 text-primary icon-animate" />
                     <div>
                        <p className="font-semibold">WhatsApp</p>
                        <p className="text-sm text-muted-foreground">Chat with our team</p>
                    </div>
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
