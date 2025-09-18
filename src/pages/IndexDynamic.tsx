
import React from 'react';
import Header from '@/components/Header';
import { HeroDynamic } from '@/components/HeroDynamic';
import { AboutDynamic } from '@/components/AboutDynamic';
import { ProductShowcaseDynamic } from '@/components/ProductShowcaseDynamic';
import HowItWorks from '@/components/HowItWorks';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { InstagramFeed } from '@/components/InstagramFeed';
import { FounderJourney } from '@/components/FounderJourney';
import { DynamicContentSection } from '@/components/DynamicContentSection';

const IndexDynamic = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroDynamic />
      <ProductShowcaseDynamic />
      <HowItWorks />
      <DynamicContentSection sectionName="testimonials" />
      <DynamicContentSection sectionName="gallery" />
      <DynamicContentSection sectionName="before_after" />
      <DynamicContentSection sectionName="ingredients" />
      <DynamicContentSection sectionName="sustainability" />
      <InstagramFeed />
      <AboutDynamic />
      <FounderJourney />
      <DynamicContentSection sectionName="social_proof" />
      <DynamicContentSection sectionName="banners" />
      <Contact />
      <Footer />
    </div>
  );
};

export default IndexDynamic;
