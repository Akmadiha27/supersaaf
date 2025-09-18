
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface FounderVideo {
  id: string;
  title: string;
  description?: string;
  video_url: string;
  thumbnail_url?: string;
  duration?: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

export const useFounderVideos = () => {
  const [videos, setVideos] = useState<FounderVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVideos = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('founder_videos')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (error) throw error;
      setVideos(data || []);
      setError(null);
    } catch (err: any) {
      setError(err.message);
      setVideos([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();

    // Subscribe to real-time changes
    const subscription = supabase
      .channel('founder_videos_changes')
      .on('postgres_changes', 
        { 
          event: '*', 
          schema: 'public', 
          table: 'founder_videos' 
        }, 
        () => {
          fetchVideos();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return {
    videos,
    loading,
    error,
    refetch: fetchVideos
  };
};
