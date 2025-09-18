
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface WebsiteImage {
  id: string;
  page_section: string;
  image_name: string;
  image_url: string;
  alt_text: string | null;
  is_active: boolean;
  display_order: number | null;
}

export const useWebsiteImages = () => {
  const [images, setImages] = useState<Record<string, WebsiteImage[]>>({});
  const [loading, setLoading] = useState(true);

  const fetchImages = async () => {
    try {
      console.log('[useWebsiteImages] Fetching images from database...');
      const { data, error } = await supabase
        .from('website_images')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (error) {
        console.error('Error fetching website images:', error);
        return;
      }

      console.log('[useWebsiteImages] Fetched images:', data);

      // Group images by page section
      const groupedImages = (data || []).reduce((acc, image) => {
        if (!acc[image.page_section]) {
          acc[image.page_section] = [];
        }
        acc[image.page_section].push(image);
        return acc;
      }, {} as Record<string, WebsiteImage[]>);

      console.log('[useWebsiteImages] Grouped images:', groupedImages);
      setImages(groupedImages);
    } catch (error) {
      console.error('Error fetching images:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();

    // Set up real-time subscription to listen for image changes
    const channel = supabase
      .channel('website_images_changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'website_images'
      }, (payload) => {
        console.log('[useWebsiteImages] Real-time update:', payload);
        fetchImages(); // Refetch all images when any change occurs
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const getImageBySection = (section: string, imageName?: string): WebsiteImage | null => {
    const sectionImages = images[section] || [];
    console.log(`[useWebsiteImages] Getting image for section: ${section}, imageName: ${imageName}`, sectionImages);
    
    if (imageName) {
      // Try exact match first
      const exactMatch = sectionImages.find(img => img.image_name === imageName);
      if (exactMatch) return exactMatch;
      
      // Try partial match
      const partialMatch = sectionImages.find(img => 
        img.image_name.toLowerCase().includes(imageName.toLowerCase()) ||
        imageName.toLowerCase().includes(img.image_name.toLowerCase())
      );
      if (partialMatch) return partialMatch;
    }
    
    // Return the first image if no specific name is provided or no match found
    return sectionImages[0] || null;
  };

  const getImageUrl = (section: string, imageName?: string, fallbackUrl?: string): string => {
    const image = getImageBySection(section, imageName);
    const url = image?.image_url || fallbackUrl || '';
    console.log(`[useWebsiteImages] Getting URL for section: ${section}, imageName: ${imageName}, result: ${url}`);
    return url;
  };

  return {
    images,
    loading,
    getImageBySection,
    getImageUrl,
    refetch: fetchImages
  };
};
