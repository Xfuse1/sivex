"use client";

import React, { useEffect } from 'react';
import { services } from '@/lib/data';
import { AnimatedSection } from '../shared/animated-section';
import './services-carousel.css';
import { cn } from '@/lib/utils';

const colorClasses: { [key: string]: string } = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  secondary: 'bg-secondary',
};

const ServicesCarousel = () => {
  useEffect(() => {
    function classToggle() {
      const el = document.querySelector('.icon-cards__content');
      if (el) {
        el.classList.toggle('step-animation');
      }
    }

    const toggle = document.querySelector('#toggle-animation');
    if (toggle) {
      toggle.addEventListener('click', classToggle);
    }

    // Ensure animation is on by default
    const contentEl = document.querySelector('.icon-cards__content');
    if (contentEl) {
        contentEl.classList.add('step-animation');
    }

    return () => {
      if (toggle) {
        toggle.removeEventListener('click', classToggle);
      }
    };
  }, []);

  // We need to duplicate services to have enough cards for a smooth looping animation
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
                {duplicatedServices.slice(0, cardsToShow).map((service, index) => (
                <div 
                    key={index} 
                    className="icon-cards__item"
                    style={{ 
                        transform: `rotateY(${index * angle}deg) translateZ(35vw)`
                    }}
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
