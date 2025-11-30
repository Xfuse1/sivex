import dynamic from 'next/dynamic';

import ContactCta from '@/components/home/contact-cta';
import DepartmentCards from '@/components/home/department-cards';
import ClientHero from '@/components/home/client-hero';

const About = dynamic(() => import('@/components/home/about'));
const WhyXfuse = dynamic(() => import('@/components/home/why-xfuse'));
const ServicesCarousel = dynamic(() => import('@/components/home/services-carousel'));

export default function Home() {
  return (
    <>
      <ClientHero />
      <DepartmentCards />
      <About />
      <WhyXfuse />
      <ServicesCarousel />
      <ContactCta />
    </>
  );
}
