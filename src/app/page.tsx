import ContactCta from '@/components/home/contact-cta';
import DepartmentCards from '@/components/home/department-cards';
import WhyChooseUs from '@/components/home/why-choose-us';
import ClientHero from '@/components/home/client-hero';
import ServicesCarousel from '@/components/home/services-carousel';

export default function Home() {
  return (
    <>
      <ClientHero />
      <DepartmentCards />
      <ServicesCarousel />
      <WhyChooseUs />
      <ContactCta />
    </>
  );
}
