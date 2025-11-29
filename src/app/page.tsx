import About from '@/components/home/about';
import ContactCta from '@/components/home/contact-cta';
import DepartmentCards from '@/components/home/department-cards';
import WhyChooseUs from '@/components/home/why-choose-us';
import OurServices from '@/components/home/our-services';
import ClientHero from '@/components/home/client-hero';

export default function Home() {
  return (
    <>
      <ClientHero />
      <About />
      <DepartmentCards />
      <OurServices />
      <WhyChooseUs />
      <ContactCta />
    </>
  );
}
