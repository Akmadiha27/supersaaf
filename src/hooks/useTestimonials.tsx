
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface Testimonial {
  id: string;
  name: string;
  email?: string;
  rating: number;
  title?: string;
  content: string;
  location?: string;
  is_approved: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface TestimonialSubmission {
  name: string;
  email?: string;
  rating: number;
  title?: string;
  content: string;
  location?: string;
}

export const useTestimonials = () => {
  return useQuery({
    queryKey: ['testimonials'],
    queryFn: async () => {
      console.log('Fetching testimonials...');
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_approved', true)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching testimonials:', error);
        throw error;
      }

      console.log('Fetched testimonials:', data);
      return data as Testimonial[];
    },
  });
};

export const useSubmitTestimonial = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (testimonial: TestimonialSubmission) => {
      console.log('Submitting testimonial:', testimonial);
      
      const { data, error } = await supabase
        .from('testimonials')
        .insert([testimonial])
        .select()
        .single();

      if (error) {
        console.error('Error submitting testimonial:', error);
        throw error;
      }

      console.log('Testimonial submitted successfully:', data);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
      toast({
        title: "Thank you for your feedback!",
        description: "Your testimonial has been submitted and will be reviewed before being published.",
      });
    },
    onError: (error) => {
      console.error('Error submitting testimonial:', error);
      toast({
        title: "Error",
        description: "Failed to submit testimonial. Please try again.",
        variant: "destructive",
      });
    },
  });
};
