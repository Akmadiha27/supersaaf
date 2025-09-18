
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { TestimonialCard } from '@/components/TestimonialCard';
import { TestimonialForm } from '@/components/TestimonialForm';
import { useTestimonials } from '@/hooks/useTestimonials';
import { Separator } from '@/components/ui/separator';
import { MessageSquare, Users, Heart } from 'lucide-react';

const Testimonials = () => {
  const { data: testimonials, isLoading, error } = useTestimonials();

  const featuredTestimonials = testimonials?.filter(t => t.is_featured) || [];
  const regularTestimonials = testimonials?.filter(t => !t.is_featured) || [];

  if (error) {
    console.error('Error loading testimonials:', error);
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-primary/10 p-4 rounded-full">
              <Heart className="w-12 h-12 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 font-heading">
            Customer Stories
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-body">
            Discover what our customers are saying about their experience with SuperSaaf products. 
            Your feedback helps us grow and serve you better.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <div className="text-2xl font-bold font-heading">
                {testimonials?.length || 0}
              </div>
              <div className="text-sm text-muted-foreground font-body">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <MessageSquare className="w-8 h-8 text-primary" />
              </div>
              <div className="text-2xl font-bold font-heading">
                {featuredTestimonials.length}
              </div>
              <div className="text-sm text-muted-foreground font-body">Featured Reviews</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <div className="text-2xl font-bold font-heading">
                {testimonials?.reduce((acc, t) => acc + t.rating, 0) / (testimonials?.length || 1) || 0}
              </div>
              <div className="text-sm text-muted-foreground font-body">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Testimonials */}
      {featuredTestimonials.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
                Featured Reviews
              </h2>
              <p className="text-muted-foreground font-body">
                Highlighted stories from our valued customers
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredTestimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </section>
      )}

      {featuredTestimonials.length > 0 && regularTestimonials.length > 0 && (
        <Separator className="my-8" />
      )}

      {/* All Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
              All Reviews
            </h2>
            <p className="text-muted-foreground font-body">
              Every story matters to us
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-64 bg-muted animate-pulse rounded-lg" />
              ))}
            </div>
          ) : regularTestimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularTestimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <MessageSquare className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 font-heading">No testimonials yet</h3>
              <p className="text-muted-foreground font-body">Be the first to share your experience!</p>
            </div>
          )}
        </div>
      </section>

      <Separator className="my-8" />

      {/* Submit Testimonial Form */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
              Share Your Story
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-body">
              Help others discover the benefits of SuperSaaf products by sharing your experience. 
              Your testimonial will be reviewed before being published.
            </p>
          </div>
          
          <TestimonialForm />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Testimonials;
