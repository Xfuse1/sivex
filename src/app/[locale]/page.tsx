import dynamic from 'next/dynamic';

import ContactCta from '@/components/home/contact-cta';
import DepartmentCards from '@/components/home/department-cards';
import ClientHero from '@/components/home/client-hero';

const About = dynamic(() => import('@/components/home/about'));
const WhySivex = dynamic(() => import('@/components/home/why-xfuse'));
const ServicesCarousel = dynamic(() => import('@/components/home/services-carousel'));
const Portfolio = dynamic(() => import('@/components/home/portfolio'));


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
