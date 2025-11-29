"use client";

import React, { useEffect, useState } from 'react';
import { services as serviceData } from '@/lib/data';
import { AnimatedSection } from '../shared/animated-section';
import './services-carousel.css';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

const ServicesCarousel = () => {
  const [isMobile, setIsMobile] = useState(false);
  const t = useTranslations('services');

  const services = [
    { icon: serviceData[0].icon, title: t('social'), description: t('socialDesc'), color: 'primary' },
    { icon: serviceData[1].icon, title: t('ads'), description: t('adsDesc'), color: 'accent' },
    { icon: serviceData[2].icon, title: t('content'), description: t('contentDesc'), color: 'secondary' },
    { icon: serviceData[3].icon, title: t('webDev'), description: t('webDevDesc'), color: 'primary' },
    { icon: serviceData[4].icon, title: t('webApps'), description: t('webAppsDesc'), color: 'accent' },
    { icon: serviceData[5].icon, title: t('automation'), description: t('automationDesc'), color: 'secondary' },
    { icon: serviceData[6].icon, title: t('cv'), description: t('cvDesc'), color: 'primary' },
    { icon: serviceData[7].icon, title: t('linkedin'), description: t('linkedinDesc'), color: 'accent' },
    { icon: serviceData[8].icon, title: t('aiBuilder'), description: t('aiBuilderDesc'), color: 'secondary' },
  ];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    const classToggle = () => {
      if (window.innerWidth >= 768) {
        const el = document.querySelector('.icon-cards__content');
        if (el) {
          el.classList.toggle('step-animation');
        }
      }
    };

    const toggle = document.querySelector('#toggle-animation');
    if (toggle) {
      toggle.addEventListener('click', classToggle);
    }
    
    if (window.innerWidth >= 768) {
        const contentEl = document.querySelector('.icon-cards__content');
        if (contentEl) {
            contentEl.classList.add('step-animation');
        }
    }

    return () => {
      window.removeEventListener('resize', checkMobile);
      if (toggle) {
        toggle.removeEventListener('click', classToggle);
      }
    };
  }, []);

  const duplicatedServices = [...services, ...services, ...services];
  
  const cardsToShow = 9;
  const angle = 360 / cardsToShow;

  return (
    <AnimatedSection>
      <div className="container text-center">
        <div className="mb-12">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            {t('title')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {t('subtitle')}
          </p>
        </div>

        <div className="flex items-center justify-center">
            <figure className="icon-cards">
            <div className="icon-cards__content">
                {(isMobile ? services : duplicatedServices.slice(0, cardsToShow)).map((service, index) => (
                <div 
                    key={index} 
                    className="icon-cards__item"
                    style={!isMobile ? { 
                        transform: `rotateY(${index * angle}deg) translateZ(35vw)`
                    } : {}}
                >
                    <div className="service-card-inner">
                        <div className={cn("service-icon", `service-icon--${service.color}`)}>
                            <service.icon className="h-10 w-10" />
                        </div>
                        <h3 className="text-xl font-bold">{service.title}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                            {service.description}
                        </p>
                    </div>
                </div>
                ))}
            </div>
            </figure>
        </div>

        <div className="checkbox" style={{ display: 'none' }}>
          <input className="d-none" id="toggle-animation" type="checkbox" defaultChecked />
          <label className="checkbox__checkbox" htmlFor="toggle-animation"></label>
          <label className="checkbox__label" htmlFor="toggle-animation">Toggle animation</label>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default ServicesCarousel;
