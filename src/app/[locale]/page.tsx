import ContactCta from '@/components/home/contact-cta';
import DepartmentCards from '@/components/home/department-cards';
import ClientHero from '@/components/home/client-hero';
import ServicesCarousel from '@/components/home/services-carousel';
import About from '@/components/home/about';
import WhyChooseUs from '@/components/home/why-choose-us';

export default function Home() {
  return (
    <>
      <ClientHero />
      <DepartmentCards />
      <About />
      <WhyChooseUs />
      <ServicesCarousel />
      <ContactCta />
    </>
  );
}
