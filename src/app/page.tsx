import About from '@/components/home/about';
import ContactCta from '@/components/home/contact-cta';
import DepartmentCards from '@/components/home/department-cards';
import FeaturedWork from '@/components/home/featured-work';
import Hero from '@/components/home/hero';
import WhyChooseUs from '@/components/home/why-choose-us';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <DepartmentCards />
      <FeaturedWork />
      <WhyChooseUs />
      <ContactCta />
    </>
  );
}
