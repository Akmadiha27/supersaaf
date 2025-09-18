
import { useFontLoader } from '@/hooks/useFontLoader';
import { HeroDynamic } from '@/components/HeroDynamic';
import Header from '@/components/Header';
import { AboutDynamic } from '@/components/AboutDynamic';
import { ProductShowcaseDynamic } from '@/components/ProductShowcaseDynamic';
import HowItWorks from '@/components/HowItWorks';
import InstagramFeed from '@/components/InstagramFeed';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { DynamicContentSection } from '@/components/DynamicContentSection';
import FounderJourney from '@/components/FounderJourney';
import BlogSection from '@/components/BlogSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import SubscriptionPlans from '@/components/SubscriptionPlans';

const Index = () => {
  // Load fonts on app initialization
  useFontLoader();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Slideshow Section */}
      <HeroDynamic />
      
      {/* Product Showcase Section */}
      <section id="products">
        <ProductShowcaseDynamic />
      </section>
      
      {/* How It Works Section */}
      <HowItWorks />
      
      {/* Subscription Plans Section */}
      <SubscriptionPlans />
      
      {/* Founder Journey Section */}
      <FounderJourney />
      
      {/* Testimonials Section */}
      <TestimonialsSection />
      
      {/* Instagram Feed */}
      <InstagramFeed />
      
      {/* About Section */}
      <section id="about">
        <AboutDynamic />
      </section>
      
      {/* Blog Section */}
      <BlogSection />
      
      {/* Contact Section */}
      <section id="contact">
        <Contact />
      </section>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
