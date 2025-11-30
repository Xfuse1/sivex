import ContactCta from '@/components/home/contact-cta';
import DepartmentCards from '@/components/home/department-cards';
import ClientHero from '@/components/home/client-hero';
import ServicesCarousel from '@/components/home/services-carousel';
import About from '@/components/home/about';
import WhySivex from '@/components/home/why-xfuse';
import Portfolio from '@/components/home/portfolio';

export default function Home() {
  return (
    <>
      <ClientHero />
      <DepartmentCards />
      <About />
      <WhySivex />
      <ServicesCarousel />
      <Portfolio />
      <ContactCta />
    </>
  );
}
