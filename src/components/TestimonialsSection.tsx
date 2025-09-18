
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

const sampleTestimonials = [
  {
    id: '1',
    name: 'Priya Sharma',
    rating: 5,
    content: 'SuperSaaf has completely transformed my cleaning routine. The products are eco-friendly and work amazingly well!',
    location: 'Mumbai'
  },
  {
    id: '2',
    name: 'Rajesh Kumar',
    rating: 5,
    content: 'Amazing quality and great results. My family loves these products and they are safe for our kids too.',
    location: 'Delhi'
  },
  {
    id: '3',
    name: 'Meera Patel',
    rating: 4,
    content: 'Excellent cleaning power and the fragrance is so refreshing. Highly recommend SuperSaaf products.',
    location: 'Ahmedabad'
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 font-heading">What Our Customers Say</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body">
            Hear from our satisfied customers who have experienced the SuperSaaf difference
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {sampleTestimonials.map((testimonial) => (
            <Card key={testimonial.id} className="h-full hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <Quote className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < testimonial.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground mb-4 leading-relaxed font-body">
                  {testimonial.content}
                </p>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <p className="font-semibold font-body">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground font-body">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
