"use client";

import React, { useEffect, useState } from 'react';
import { services } from '@/lib/data';
import { AnimatedSection } from '../shared/animated-section';
import './services-carousel.css';
import { cn } from '@/lib/utils';

const ServicesCarousel = () => {
  const [isMobile, setIsMobile] = useState(false);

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
    
    // Auto-start animation on desktop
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

  // We need to duplicate services to have enough cards for a smooth looping animation on desktop
  const duplicatedServices = [...services, ...services, ...services];
  
  // Define the number of cards to show in the carousel
  const cardsToShow = 9;
  const angle = 360 / cardsToShow;

  return (
    <AnimatedSection>
      <div className="container text-center">
        <div className="mb-12">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            Our Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            A complete suite of marketing, web, and career services tailored to your business.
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

        {/* This toggle is hidden but kept for functionality */}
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
