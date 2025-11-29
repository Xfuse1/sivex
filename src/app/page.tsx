import ContactCta from '@/components/home/contact-cta';
import DepartmentCards from '@/components/home/department-cards';
import About from '@/components/home/about';
import ClientHero from '@/components/home/client-hero';
import ServicesCarousel from '@/components/home/services-carousel';

export default function Home() {
  return (
    <>
      <ClientHero />
      <DepartmentCards />
      <About />
      <ServicesCarousel />
      <ContactCta />
    </>
  );
}
