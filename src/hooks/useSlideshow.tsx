
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface SlideshowItem {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image_url?: string;
  button_text?: string;
  button_url?: string;
  display_order: number;
  is_active: boolean;
}

export const useSlideshow = () => {
  const [slides, setSlides] = useState<SlideshowItem[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSlides = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('content_sections')
        .select('*')
        .eq('section_name', 'hero_slideshow')
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (error) throw error;
      
      // Transform content_sections data to slideshow format
      const transformedSlides = (data || []).map(section => ({
        id: section.id,
        title: section.title || 'Untitled Slide',
        subtitle: '', // Not available in content_sections
        description: section.content || '',
        image_url: section.image_url || '',
        button_text: '', // Not available in content_sections 
        button_url: '', // Not available in content_sections
        display_order: section.display_order,
        is_active: section.is_active
      }));
      
      setSlides(transformedSlides);
      setError(null);
    } catch (err: any) {
      setError(err.message);
      setSlides([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSlides();

    // Subscribe to real-time changes
    const subscription = supabase
      .channel('slideshow_changes')
      .on('postgres_changes', 
        { 
          event: '*', 
          schema: 'public', 
          table: 'content_sections',
          filter: 'section_name=eq.hero_slideshow'
        }, 
        () => {
          fetchSlides();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Auto-advance slideshow every 5 seconds
  useEffect(() => {
    if (slides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return {
    slides,
    currentSlide,
    loading,
    error,
    goToSlide,
    nextSlide,
    prevSlide,
    refetch: fetchSlides
  };
};
