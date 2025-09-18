
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';
import { type Testimonial } from '@/hooks/useTestimonials';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export const TestimonialCard = ({ testimonial }: TestimonialCardProps) => {
  return (
    <Card className="h-full hover:shadow-lg transition-shadow duration-300">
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
            {testimonial.title && (
              <h3 className="font-semibold text-lg mb-2 font-heading">
                {testimonial.title}
              </h3>
            )}
          </div>
        </div>

        <p className="text-muted-foreground mb-4 leading-relaxed font-body">
          {testimonial.content}
        </p>

        <div className="flex items-center justify-between pt-4 border-t">
          <div>
            <p className="font-semibold font-body">{testimonial.name}</p>
            {testimonial.location && (
              <p className="text-sm text-muted-foreground font-body">
                {testimonial.location}
              </p>
            )}
          </div>
          {testimonial.is_featured && (
            <div className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium">
              Featured
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
