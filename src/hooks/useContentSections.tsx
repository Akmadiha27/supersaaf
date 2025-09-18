
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface ContentSection {
  id: string;
  section_name: string;
  section_type: string;
  title?: string;
  content?: string;
  image_url?: string;
  video_url?: string;
  display_order: number;
  is_active: boolean;
}

export const useContentSections = () => {
  const [sections, setSections] = useState<ContentSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSections = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('content_sections')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (error) throw error;
      setSections(data || []);
      setError(null);
    } catch (err: any) {
      setError(err.message);
      setSections([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSections();

    // Subscribe to real-time changes
    const subscription = supabase
      .channel('content_sections_changes')
      .on('postgres_changes', 
        { 
          event: '*', 
          schema: 'public', 
          table: 'content_sections' 
        }, 
        () => {
          fetchSections();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const getSectionsByType = (type: string) => {
    return sections.filter(section => section.section_type === type);
  };

  const getSectionByName = (name: string) => {
    return sections.find(section => section.section_name === name);
  };

  return {
    sections,
    loading,
    error,
    getSectionsByType,
    getSectionByName,
    refetch: fetchSections
  };
};
